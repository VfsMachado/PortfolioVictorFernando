import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const TelemetryBar: React.FC = () => {
  return (
    <div className="bg-[#090e1a] border-y border-cyan-500/20 py-4 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {PORTFOLIO_DATA.telemetry.map((item, index) => (
          <div
            key={index}
            className={`p-3 sm:p-4 rounded-lg bg-[#0d1627] border border-cyan-900/40 hover:border-cyan-500/50 transition-all hover:-translate-y-0.5 group ${
              index === PORTFOLIO_DATA.telemetry.length - 1 && PORTFOLIO_DATA.telemetry.length % 2 !== 0
                ? 'col-span-2 sm:col-span-1'
                : ''
            }`}
          >
            <div className="text-[11px] font-mono tracking-wider text-slate-400 uppercase flex items-center justify-between">
              <span>{item.label}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform"></span>
            </div>
            <div className="text-lg sm:text-xl md:text-2xl font-bold font-mono text-cyan-300 mt-1">
              {item.value}
            </div>
            <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">
              {item.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
