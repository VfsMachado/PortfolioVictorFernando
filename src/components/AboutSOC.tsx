import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import foto7 from '../assets/foto7.jpg';

export const AboutSOC: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#060913] text-slate-200 border-b border-cyan-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <span>&gt;_ PERFIL DO ANALISTA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Transição Estratégica: <span className="text-cyan-400">Dev & Redes → SOC / Cibersegurança</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-3xl">
            A união da rotina prática em monitoramento de alta escala com a capacidade de criar ferramentas, scripts e automações defensivas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Photo & Operator Badge Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative p-2 rounded-2xl bg-gradient-to-b from-cyan-500/20 via-transparent to-emerald-500/20 border border-cyan-500/30 shadow-2xl shadow-cyan-950/50 max-w-sm w-full">
              <div className="overflow-hidden rounded-xl bg-slate-900 relative">
                <img
                  src={foto7}
                  alt={PORTFOLIO_DATA.personal.name}
                  className="w-full h-80 sm:h-96 object-cover object-center filter contrast-105 hover:scale-105 transition-transform duration-500"
                />
                {/* Tech HUD overlay on image */}
                <div className="absolute top-3 left-3 bg-[#060913]/85 backdrop-blur-md px-2.5 py-1 rounded border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                  ID: VFS-2026 // SOC-NOC
                </div>
                <div className="absolute bottom-3 right-3 bg-emerald-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-emerald-500/40 text-[11px] font-mono text-emerald-400">
                  ● ACTIVE OPERATOR
                </div>
              </div>

              {/* Quick stats under photo */}
              <div className="mt-3 p-3 bg-[#0a1220] rounded-xl border border-cyan-900/40 flex justify-around text-center font-mono">
                <div>
                  <span className="block text-xs text-slate-400">Local</span>
                  <span className="text-xs text-cyan-300 font-semibold">Salvador/BA</span>
                </div>
                <div className="border-r border-slate-700/50"></div>
                <div>
                  <span className="block text-xs text-slate-400">Graduação</span>
                  <span className="text-xs text-cyan-300 font-semibold">Ciência da Comp.</span>
                </div>
                <div className="border-r border-slate-700/50"></div>
                <div>
                  <span className="block text-xs text-slate-400">Foco</span>
                  <span className="text-xs text-emerald-400 font-semibold">SOC / NOC N1</span>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative & Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed font-sans">
              {PORTFOLIO_DATA.personal.bio.map((paragraph, idx) => (
                <p key={idx} className="bg-[#0b1424]/60 p-4 rounded-xl border border-cyan-900/30">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Core Pillars Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
              <div className="p-4 rounded-xl bg-[#091120] border border-cyan-800/40 hover:border-cyan-400/60 transition-all">
                <div className="text-2xl mb-2">🌐</div>
                <h4 className="text-cyan-300 font-bold text-sm font-mono">NOC & Provedor</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Atendimento diário, resolução de incidentes FTTH, PRTG, Grafana, MikroTik e IPAM.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#091120] border border-emerald-800/40 hover:border-emerald-400/60 transition-all">
                <div className="text-2xl mb-2">🛡️</div>
                <h4 className="text-emerald-300 font-bold text-sm font-mono">Segurança Defensiva</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Cisco Cyber, TryHackMe, triagem de anomalias, Nmap, Burp Suite, Wazuh e Splunk.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#091120] border border-purple-800/40 hover:border-purple-400/60 transition-all">
                <div className="text-2xl mb-2">⚡</div>
                <h4 className="text-purple-300 font-bold text-sm font-mono">Automação & Dev</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Python, JavaScript, Telegram Bot API para telemetria de campo e ferramentas internas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
