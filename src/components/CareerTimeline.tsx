import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { TimelineItem } from '../data/portfolioData';

export const CareerTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-24 bg-[#070c17] text-slate-200 border-b border-cyan-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-2">
            <span>// TRAJETÓRIA OPERACIONAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Experiência Profissional & Atuação de Campo
          </h2>
          <p className="text-slate-400 text-sm md:text-base mt-1">
            Vivência diária em ambiente de provedor de internet (ISP) atendendo mais de 21 mil clientes.
          </p>
        </div>

        {/* Timeline Items */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-cyan-500/30 space-y-12">
          {PORTFOLIO_DATA.timeline.map((item: TimelineItem, idx: number) => (
            <div key={idx} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#070c17] border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/30 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:bg-[#070c17]"></span>
              </div>

              {/* Card Container */}
              <div className="p-6 rounded-2xl bg-[#0a1222] border border-cyan-900/40 hover:border-cyan-500/50 transition-all shadow-xl shadow-black/30">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold font-mono text-white group-hover:text-cyan-300 transition-colors">
                      {item.role}
                    </h3>
                    <div className="text-sm font-mono text-cyan-400 font-semibold mt-0.5">
                      {item.company} • <span className="text-slate-400">{item.location} ({item.type})</span>
                    </div>
                  </div>
                  <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
                    {item.period}
                  </span>
                </div>

                {/* Responsibilities */}
                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {item.description.map((desc, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5">
                      <span className="text-cyan-400 font-mono mt-1">▸</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                  {item.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded text-xs font-mono bg-[#0f1b30] text-cyan-200 border border-cyan-800/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
