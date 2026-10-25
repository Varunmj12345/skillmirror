import React from 'react';

const insights = [
  { id: 1, label: 'Market Velocity', value: '+14%', status: 'rising', color: 'brand-neural' },
  { id: 2, label: 'Skill Retention', value: '88%', status: 'stable', color: 'brand-emerald' },
  { id: 3, label: 'Gap Criticality', value: 'High', status: 'warning', color: 'orange-500' },
];

const AIInsightPanel = () => {
  return (
    <div className="border border-zinc-800 bg-zinc-900/90 p-6 flex flex-col justify-between h-full relative">
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1.5 h-1.5 bg-amber-500 animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
            NEURAL ENGINE INSIGHTS
          </span>
        </div>
        <h3 className="text-base sm:text-lg font-normal tracking-tight text-white">
          Next Best Action
        </h3>
        <p className="text-xs font-mono text-zinc-400 mt-2 leading-relaxed">
          Your readiness for "Senior Backend Engineer" has improved by <span className="text-emerald-400 font-medium">4% this week</span>. 
          Mastering <span className="text-white font-medium">Kafka Streams</span> will unlock a ₹3.5L salary increase.
        </p>
      </div>

      <div className="space-y-2.5 my-2">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="p-3 border border-zinc-800 bg-zinc-950 flex items-center justify-between hover:border-zinc-700 transition-colors"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                {insight.label}
              </span>
              <span className="text-sm font-mono font-medium text-white tabular-nums">
                {insight.value}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-mono uppercase tracking-widest ${
                insight.status === 'rising' ? 'text-emerald-400' :
                insight.status === 'stable' ? 'text-blue-400' : 'text-amber-400'
              }`}>
                {insight.status}
              </span>
              <div className={`w-1.5 h-1.5 ${
                insight.status === 'rising' ? 'bg-emerald-500' :
                insight.status === 'stable' ? 'bg-blue-500' : 'bg-amber-500'
              }`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIInsightPanel;

