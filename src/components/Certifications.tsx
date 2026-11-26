import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-16 md:py-24 bg-[#070c17] text-slate-200 border-b border-cyan-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-2">
            <span>// CAPACITAÇÃO & FORMAÇÃO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certificações, Cursos & Roadmap
          </h2>
          <p className="text-slate-400 text-sm md:text-base mt-1">
            Qualificações oficiais e trilhas práticas ativas direcionadas para Defesa Cibernética e Redes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.certifications.map((cert, idx) => {
            const isCompleted = cert.status === 'Concluído';
            const isInProgress = cert.status === 'Em andamento';

            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#0a1222] border border-cyan-900/40 hover:border-cyan-500/50 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono text-cyan-400 font-bold tracking-wide">
                      {cert.issuer}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                        isCompleted
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                          : isInProgress
                          ? 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
                          : 'bg-purple-950/80 text-purple-300 border border-purple-500/40'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="font-mono font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Trilha de Cibersegurança</span>
                  <span className="text-cyan-400">🛡️</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Education Row */}
        <div className="mt-12 p-6 rounded-2xl bg-[#0a1222]/80 border border-cyan-900/40">
          <h3 className="text-sm font-mono uppercase tracking-wider text-cyan-400 mb-4 font-bold">
            Formação Acadêmica & Base Técnica
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PORTFOLIO_DATA.education.map((edu, eIdx) => (
              <div key={eIdx} className="p-4 rounded-xl bg-[#070c17] border border-cyan-950 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-emerald-400 font-semibold">{edu.status}</span>
                  <h4 className="text-base font-bold text-white mt-1">{edu.degree}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{edu.institution}</p>
                </div>
                <div className="text-[11px] font-mono text-slate-500 mt-3 pt-2 border-t border-slate-800">
                  {edu.period}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
