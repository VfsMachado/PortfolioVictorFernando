import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-[#060913] text-slate-200 border-b border-cyan-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
              <span>// CONEXÃO OPERACIONAL</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Vamos conversar sobre oportunidades em <span className="text-cyan-400">SOC, NOC & Redes</span>?
            </h2>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Estou ativamente disponível para atuar como <strong>Analista SOC N1</strong>, <strong>Analista de Redes</strong> ou <strong>Suporte Técnico Especializado</strong>. Agilidade para resolver problemas, proatividade de campo e vontade de aprender.
            </p>

            {/* Direct Connect Cards */}
            <div className="space-y-3 pt-2 font-mono text-sm">
              <a
                href={PORTFOLIO_DATA.personal.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0a1222] border border-emerald-900/40 hover:border-emerald-500/60 transition-all text-slate-200 hover:text-emerald-300 group"
              >
                <span className="w-8 h-8 rounded-lg bg-emerald-950 flex items-center justify-center text-emerald-400 text-base">
                  💬
                </span>
                <div>
                  <div className="text-[11px] text-slate-400">WhatsApp Direto</div>
                  <div className="font-bold">{PORTFOLIO_DATA.personal.phone}</div>
                </div>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0a1222] border border-cyan-900/40 hover:border-cyan-500/60 transition-all text-slate-200 hover:text-cyan-300 group"
              >
                <span className="w-8 h-8 rounded-lg bg-cyan-950 flex items-center justify-center text-cyan-400 text-base">
                  💼
                </span>
                <div>
                  <div className="text-[11px] text-slate-400">LinkedIn</div>
                  <div className="font-bold">linkedin.com/in/vfsmachado27</div>
                </div>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0a1222] border border-purple-900/40 hover:border-purple-500/60 transition-all text-slate-200 hover:text-purple-300 group"
              >
                <span className="w-8 h-8 rounded-lg bg-purple-950 flex items-center justify-center text-purple-400 text-base">
                  ⚡
                </span>
                <div>
                  <div className="text-[11px] text-slate-400">GitHub</div>
                  <div className="font-bold">github.com/VfsMachado</div>
                </div>
              </a>

              <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0a1222] border border-slate-800 hover:border-cyan-500/40 transition-all text-slate-200 hover:text-cyan-300">
                <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 text-base">
                  ✉️
                </span>
                <div>
                  <div className="text-[11px] text-slate-400">E-mail</div>
                  <span className="font-bold">{PORTFOLIO_DATA.personal.email}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Direct Message Box */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#091122] border border-cyan-500/40 shadow-2xl shadow-cyan-950/40">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-cyan-900/40">
                <h3 className="font-mono font-bold text-white text-sm sm:text-base">
                  // DISPATCH_MESSAGE
                </h3>
                <span className="text-xs font-mono text-emerald-400 whitespace-nowrap">● READY</span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const name = (form.elements.namedItem('name') as HTMLInputElement)?.value;
                  const email = (form.elements.namedItem('email') as HTMLInputElement)?.value;
                  const message = (form.elements.namedItem('message') as HTMLTextAreaElement)?.value;
                  const mailtoLink = `mailto:${PORTFOLIO_DATA.personal.email}?subject=Contato de Recrutamento - ${encodeURIComponent(name)}&body=${encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`)}`;
                  window.location.href = mailtoLink;
                }}
                className="space-y-4 font-mono text-xs"
              >
                <div>
                  <label className="block text-slate-400 mb-1">Seu Nome / Empresa</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Ex: Carlos Recrutador (Tech Security)"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#060a14] border border-cyan-900/60 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Seu E-mail ou Telefone</label>
                  <input
                    type="text"
                    name="email"
                    required
                    placeholder="Ex: contato@empresa.com.br"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#060a14] border border-cyan-900/60 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Mensagem / Proposta</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Olá Victor, vimos sua experiência em redes e transição para SOC..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#060a14] border border-cyan-900/60 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold tracking-wider uppercase transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2"
                >
                  <span>Enviar Mensagem</span>
                  <span>↗</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
