import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { SkillCategory } from '../data/portfolioData';

export const SkillsMatrix: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const categories = PORTFOLIO_DATA.skillCategories;

  const filteredCategories = selectedFilter === 'all'
    ? categories
    : categories.filter(c => c.title.toLowerCase().includes(selectedFilter));

  return (
    <section id="skills" className="py-16 md:py-24 bg-[#070c17] text-slate-200 border-b border-cyan-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-2">
              <span>// ARQUITETURA DE COMPETÊNCIAS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Habilidades Técnicas & Ferramentas
            </h2>
            <p className="text-slate-400 text-sm md:text-base mt-1">
              Conhecimentos práticos de campo estruturados para Operações de Rede, SOC e Engenharia.
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Todas' },
              { id: 'noc', label: 'NOC & Redes' },
              { id: 'soc', label: 'SOC & Cyber' },
              { id: 'automação', label: 'Automação & Dev' },
              { id: 'sistemas', label: 'Linux & Sistemas' },
              { id: 'metodologias', label: 'Gestão & ITIL' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedFilter === f.id
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-[#0e172a] text-slate-400 border border-cyan-900/40 hover:text-cyan-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat: SkillCategory, idx: number) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#0a1222] border border-cyan-900/40 hover:border-cyan-500/50 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3 className="font-mono font-bold text-white text-base group-hover:text-cyan-300 transition-colors min-w-0">
                    {cat.title}
                  </h3>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30 whitespace-nowrap flex-shrink-0">
                    {cat.skills.length} techs
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-4">{cat.description}</p>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => {
                    const isAdvanced = skill.level === 'Avançado';
                    const isStudying = skill.level?.includes('Estudando');

                    return (
                      <span
                        key={sIdx}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border transition-all ${
                          isAdvanced
                            ? 'bg-purple-950/40 text-purple-300 border-purple-500/40'
                            : isStudying
                            ? 'bg-amber-950/30 text-amber-300 border-amber-500/30'
                            : 'bg-[#0f1b30] text-cyan-200 border-cyan-800/40 hover:border-cyan-400'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          isAdvanced ? 'bg-purple-400' : isStudying ? 'bg-amber-400' : 'bg-cyan-400'
                        }`}></span>
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Category Footer Indicator */}
              <div className="mt-6 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>VERIFICADO EM OPERAÇÃO</span>
                <span className="text-emerald-400">✓ ATIVO</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
