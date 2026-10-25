from datetime import timedelta
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase
from django.utils import timezone
from rest_framework.test import APIClient

from apps.problems.models import Problem, ProjectRequirement
from apps.problems.services import LiveUrlVerificationService
from apps.roadmaps.models import Roadmap, RoadmapStep, UserRoadmap
from apps.skills.analysis import validate_uploaded_document
from apps.skills.models import CommunityTemplate
from apps.users.models import PasswordResetToken, User, UserProfile


class SecurityAndPerfAuditTests(TestCase):
    def setUp(self):
        cache.clear()
        self.client = APIClient()

        self.owner = User.objects.create_user(
            username='owner_user',
            email='owner@example.com',
            password='StrongPassword!2026',
        )
        UserProfile.objects.get_or_create(user=self.owner, defaults={'role': 'student'})

        self.attacker = User.objects.create_user(
            username='attacker_user',
            email='attacker@example.com',
            password='StrongPassword!2026',
        )
        UserProfile.objects.get_or_create(user=self.attacker, defaults={'role': 'student'})

    def test_sec15_ssrf_requires_auth_and_blocks_internal_ips(self):
        # Unauthenticated request must be rejected
        res = self.client.post('/api/problems/projects/check-live-url/', {'url': 'https://example.com'}, format='json')
        self.assertEqual(res.status_code, 401)

        # Internal / loopback / metadata targets must be blocked before network I/O
        svc = LiveUrlVerificationService()
        for blocked_url in (
            'http://127.0.0.1:8000/admin/',
            'http://localhost:8000/api/health/deep/',
            'http://169.254.169.254/latest/meta-data/',
            'http://10.0.0.1/internal',
            'http://192.168.1.1/router',
            'ftp://example.com/file',
        ):
            result = svc.check_live_url(blocked_url)
            self.assertFalse(result['is_valid'], f"Expected {blocked_url} to be blocked")
            self.assertEqual(result['status'], 'unreachable')

    def test_sec09_ai_chat_requires_authentication(self):
        res = self.client.post('/api/ai/chat/', {'message': 'Hello'}, format='json')
        self.assertEqual(res.status_code, 401)

    def test_sec10_sec11_problem_idor_and_moderation_access_control(self):
        problem = Problem.objects.create(
            title='Owner Problem',
            description='Detailed problem description for testing IDOR protection.',
            submitted_by=self.owner,
        )
        req = ProjectRequirement.objects.create(
            problem=problem,
            requirement_id='REQ-1',
            title='Must be secure',
            req_type='functional',
        )

        # Attacker cannot confirm requirements or trigger validation/analysis
        self.client.force_authenticate(user=self.attacker)
        r1 = self.client.post(f'/api/problems/{problem.id}/confirm-req/{req.requirement_id}/', {'action': 'confirm'}, format='json')
        self.assertEqual(r1.status_code, 403)

        r2 = self.client.post(f'/api/problems/{problem.id}/analyze/', format='json')
        self.assertEqual(r2.status_code, 403)

        r3 = self.client.post(f'/api/problems/{problem.id}/validate/', format='json')
        self.assertEqual(r3.status_code, 403)

        r4 = self.client.get(f'/api/problems/{problem.id}/duplicates/')
        self.assertEqual(r4.status_code, 403)

        # Problem owner can confirm requirements
        self.client.force_authenticate(user=self.owner)
        r_owner = self.client.post(f'/api/problems/{problem.id}/confirm-req/{req.requirement_id}/', {'action': 'confirm'}, format='json')
        self.assertEqual(r_owner.status_code, 200)
        req.refresh_from_db()
        self.assertEqual(req.status, 'confirmed')

    def test_sec12_roadmap_idor_blocked(self):
        roadmap = Roadmap.objects.create(title='Owner Roadmap', description='Desc')
        UserRoadmap.objects.create(user=self.owner, roadmap=roadmap)
        step = RoadmapStep.objects.create(roadmap=roadmap, title='Phase 1', description='Step 1', order=1)

        self.client.force_authenticate(user=self.attacker)
        self.assertEqual(self.client.get(f'/roadmaps/{roadmap.id}/').status_code, 403)
        self.assertEqual(self.client.delete(f'/roadmaps/{roadmap.id}/').status_code, 403)
        self.assertEqual(self.client.get(f'/roadmaps/ai/recommend/?roadmap_id={roadmap.id}').status_code, 403)
        self.assertEqual(self.client.post('/roadmaps/progress/', {'step_id': step.id, 'completed': True}, format='json').status_code, 403)
        self.assertEqual(self.client.get(f'/roadmaps/mini-mock/?step_id={step.id}').status_code, 403)
        self.assertTrue(Roadmap.objects.filter(id=roadmap.id).exists())

    def test_sec13_community_template_idor_blocked(self):
        tpl = CommunityTemplate.objects.create(
            name='Clean Template',
            description='Approved template',
            created_by=self.owner,
            is_approved=True,
        )
        self.client.force_authenticate(user=self.attacker)
        res_del = self.client.delete(f'/api/skills/resume/community-templates/{tpl.id}/')
        self.assertEqual(res_del.status_code, 403)
        self.assertTrue(CommunityTemplate.objects.filter(id=tpl.id).exists())

    def test_sec06_2fa_brute_force_lockout(self):
        profile = self.owner.profile
        profile.two_factor_enabled = True
        profile.two_factor_code = '654321'
        profile.two_factor_code_expires = timezone.now() + timedelta(minutes=10)
        profile.save()

        # 5 wrong attempts should invalidate the OTP and lock out further attempts
        for i in range(5):
            r = self.client.post('/api/users/verify-2fa/', {'email': self.owner.email, 'code': '000000'}, format='json')
            self.assertEqual(r.status_code, 400)

        # 6th attempt even with the original code must fail with 429 and code must be cleared
        r_locked = self.client.post('/api/users/verify-2fa/', {'email': self.owner.email, 'code': '654321'}, format='json')
        self.assertEqual(r_locked.status_code, 429)
        profile.refresh_from_db()
        self.assertIsNone(profile.two_factor_code)

    def test_sec07_password_reset_enforces_validators(self):
        token_obj = PasswordResetToken.objects.create(
            user=self.owner,
            token='valid-reset-token-12345',
            expires_at=timezone.now() + timedelta(minutes=15),
        )
        # Common password ('password123') has >=8 chars but must be rejected by CommonPasswordValidator
        res = self.client.post('/api/users/reset-password/', {
            'token': token_obj.token,
            'password': 'password123',
        }, format='json')
        self.assertEqual(res.status_code, 400)
        token_obj.refresh_from_db()
        self.assertFalse(token_obj.is_used)

    def test_sec17_file_upload_validation_blocks_html_and_spoofed_pdf(self):
        html_file = SimpleUploadedFile('exploit.html', b'<script>alert(1)</script>', content_type='text/html')
        ok, err, _ = validate_uploaded_document(html_file)
        self.assertFalse(ok)
        self.assertIn('Unsupported file type', err)

        spoofed_pdf = SimpleUploadedFile('resume.pdf', b'<html>not a pdf</html>', content_type='application/pdf')
        ok2, err2, _ = validate_uploaded_document(spoofed_pdf)
        self.assertFalse(ok2)
        self.assertIn('%PDF-', err2)

        valid_pdf = SimpleUploadedFile('resume.pdf', b'%PDF-1.4\n1 0 obj\n<<>>\nendobj\n', content_type='application/pdf')
        ok3, err3, ext3 = validate_uploaded_document(valid_pdf)
        self.assertTrue(ok3)
        self.assertIsNone(err3)
        self.assertEqual(ext3, 'pdf')

    def test_perf01_problem_list_no_n_plus_one_queries(self):
        for i in range(8):
            p = Problem.objects.create(title=f'Prob {i}', description='Desc', submitted_by=self.owner)
            ProjectRequirement.objects.create(problem=p, requirement_id=f'R-{i}', title='Req', req_type='functional')

        with self.assertNumQueries(3):
            res = self.client.get('/api/problems/')
            self.assertEqual(res.status_code, 200)
            self.assertEqual(len(res.data), 8)

    def test_gmail_signup_validation_and_demo_subscription_credits(self):
        # 1. Non-Gmail address must be rejected
        r_non_gmail = self.client.post('/api/users/register/', {
            'username': 'Alex Rivera',
            'email': 'alex@outlook.com',
            'password': 'StrongPassword!2026',
        }, format='json')
        self.assertEqual(r_non_gmail.status_code, 400)

        # 2. Dummy Gmail handle must be rejected
        r_dummy_gmail = self.client.post('/api/users/register/', {
            'username': 'Test User',
            'email': 'testuser@gmail.com',
            'password': 'StrongPassword!2026',
        }, format='json')
        self.assertEqual(r_dummy_gmail.status_code, 400)

        # 3. Valid personal Gmail succeeds and starts with 10 free credits
        r_valid_gmail = self.client.post('/api/users/register/', {
            'username': 'Alex Rivera',
            'email': 'alex.rivera99@gmail.com',
            'password': 'StrongPassword!2026',
        }, format='json')
        self.assertEqual(r_valid_gmail.status_code, 201)

        new_user = User.objects.get(email='alex.rivera99@gmail.com')
        self.assertEqual(new_user.profile.subscription_plan, 'free')
        self.assertEqual(new_user.profile.credits_remaining, 10)
        self.assertEqual(new_user.profile.credits_limit, 10)

        # 4. Exhaust credits and verify 402 Payment Required is returned
        new_user.profile.credits_remaining = 0
        new_user.profile.save(update_fields=['credits_remaining'])

        self.client.force_authenticate(user=new_user)
        r_exhausted = self.client.post('/api/ai/chat/', {'message': 'Help me with my career'}, format='json')
        self.assertEqual(r_exhausted.status_code, 402)
        self.assertTrue(r_exhausted.data.get('upgrade_required'))

        # 5. Demo upgrade to Plus (100 credits) restores access immediately
        r_upgrade_plus = self.client.post('/api/users/subscription/', {'plan': 'plus'}, format='json')
        self.assertEqual(r_upgrade_plus.status_code, 200)
        self.assertEqual(r_upgrade_plus.data['subscription_plan'], 'plus')
        self.assertEqual(r_upgrade_plus.data['credits_remaining'], 100)

        # 6. Demo upgrade to Pro grants unlimited credits
        r_upgrade_pro = self.client.post('/api/users/subscription/', {'plan': 'pro'}, format='json')
        self.assertEqual(r_upgrade_pro.status_code, 200)
        self.assertEqual(r_upgrade_pro.data['subscription_plan'], 'pro')
        self.assertTrue(r_upgrade_pro.data['is_unlimited'])

    def test_fetch_live_jobs_handles_duplicate_job_and_salary_records(self):
        """Ensure /api/jobs/fetch-live-jobs/ does not crash with MultipleObjectsReturned when duplicate Job/SalaryData exist."""
        from unittest.mock import patch
        from apps.jobs.models import Job
        from apps.analytics.models import SalaryData
        from apps.jobs.services.agent_reach_service import AgentReachJobService

        # Seed duplicate Job rows and duplicate SalaryData rows
        for _ in range(2):
            Job.objects.create(
                title='Senior Data Scientist',
                company='Flipkart',
                location='Bengaluru, India',
                description='Duplicate test entry',
                employment_type='full_time',
                salary=2400000,
            )
            SalaryData.objects.create(
                job_role='Data Scientist',
                location='India (Tech Hubs)',
                experience_level='Entry Level (0-2 Yrs)',
                min_salary=600000,
                max_salary=900000,
                median_salary=750000,
                currency='INR',
            )

        self.client.force_authenticate(user=self.owner)
        with patch.object(AgentReachJobService, 'fetch_live_job_postings_from_apis', return_value=[
            {
                'title': 'Senior Data Scientist',
                'company': 'Flipkart',
                'location': 'Bengaluru, India',
                'description': 'Updated description',
                'salary': '₹24L - ₹30L',  # non-numeric salary string edge case
            }
        ]), patch.object(AgentReachJobService, 'synthesize_with_groq_or_default', return_value={
            'total_open_jobs': 4280,
            'avg_salary_min': 850000,
            'avg_salary_max': 2400000,
            'remote_ratio': 38.5,
            'onsite_ratio': 61.5,
            'top_companies': ['Flipkart', 'Swiggy'],
            'location_heatmap': {'Bengaluru': 1820},
            'top_required_skills': [{'name': 'Python', 'count': 94}],
            'growth_rate': 15.0,
            'sample_jobs': [
                {
                    'title': 'Senior Data Scientist',
                    'company': 'Flipkart',
                    'location': 'Bengaluru, India',
                    'description': 'Updated description',
                    'salary': '₹24L - ₹30L',
                }
            ],
        }):
            resp = self.client.get('/api/jobs/fetch-live-jobs/?role=Data+Scientist&refresh=true')

        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data['role_name'], 'Data Scientist')
        # Verify duplicate rows were self-healed down to 1
        self.assertEqual(Job.objects.filter(title='Senior Data Scientist', company='Flipkart').count(), 1)
        self.assertEqual(
            SalaryData.objects.filter(
                job_role='Data Scientist',
                location='India (Tech Hubs)',
                experience_level='Entry Level (0-2 Yrs)',
            ).count(),
            1,
        )


