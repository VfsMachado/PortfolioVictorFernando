import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const FooterSOC: React.FC = () => {
  return (
    <footer className="bg-[#04060c] py-8 text-slate-400 font-mono text-xs border-t border-cyan-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <span className="text-white font-bold">{PORTFOLIO_DATA.personal.name}</span>
          <span className="block text-slate-500 mt-0.5">
            Operações de Redes, Monitoramento & Cibersegurança Defensiva
          </span>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
          <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">
            LinkedIn
          </a>
          <span>•</span>
          <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">
            GitHub
          </a>
          <span>•</span>
          <a href={PORTFOLIO_DATA.personal.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">
            WhatsApp
          </a>
        </div>

        <div className="text-slate-500 text-[11px]">
          [STATUS: OPERATIONAL] • {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};
