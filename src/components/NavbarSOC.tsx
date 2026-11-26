import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const NavbarSOC: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { label: 'Início', href: '#home' },
    { label: 'Sobre', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projetos & Labs', href: '#projects' },
    { label: 'Experiência', href: '#experience' },
    { label: 'Certificações', href: '#certifications' },
    { label: 'Terminal', href: '#terminal' },
    { label: 'Contato', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#060913]/90 backdrop-blur-md border-b border-cyan-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5 font-mono group">
          <span className="w-3 h-3 rounded bg-cyan-400 group-hover:scale-125 transition-transform"></span>
          <span className="font-extrabold text-white text-base tracking-wider group-hover:text-cyan-400 transition-colors">
            VICTOR.FERNANDO
          </span>
          <span className="text-[11px] text-cyan-400 bg-cyan-950/70 px-2 py-0.5 rounded border border-cyan-500/30 hidden sm:inline-block">
            SOC/NOC N1
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6 font-mono text-xs">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-300 hover:text-cyan-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Call */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={PORTFOLIO_DATA.personal.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-mono text-xs border border-cyan-500/40 transition-all flex items-center gap-1.5"
          >
            <span>●</span>
            <span>Contratar</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white font-mono text-xl"
          aria-label="Abrir Menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070c17] border-b border-cyan-900/50 px-4 py-4 space-y-3 font-mono text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={PORTFOLIO_DATA.personal.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center w-full py-2 rounded bg-cyan-500 text-slate-950 font-bold text-xs"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
