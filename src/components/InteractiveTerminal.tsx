import React, { useState, useRef, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState<string>('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: (
        <div>
          <p className="text-cyan-300 font-bold">● ANALYST SHELL v2.4 - OPERATIONAL TERMINAL</p>
          <p className="text-slate-400 text-xs mt-1">
            Digite <span className="text-emerald-400 font-bold">help</span> para listar os comandos ou clique nos atalhos abaixo.
          </p>
        </div>
      )
    }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll only within the terminal container, not the whole page
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    if (!cleanCmd) return;

    let output: React.ReactNode = null;

    switch (cleanCmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-cyan-300 font-bold">// COMANDOS DISPONÍVEIS:</p>
            <p><span className="text-emerald-400">whoami</span> - Dados do analista e objetivo profissional</p>
            <p><span className="text-emerald-400">noc</span> - Métricas e infraestrutura da operação ITS Brasil</p>
            <p><span className="text-emerald-400">soc</span> - Ferramentas e práticas de cibersegurança defensiva</p>
            <p><span className="text-emerald-400">skills</span> - Lista de competências técnicas</p>
            <p><span className="text-emerald-400">projects</span> - Projetos e laboratórios em destaque</p>
            <p><span className="text-emerald-400">contact</span> - Links de contato (WhatsApp, LinkedIn, Email)</p>
            <p><span className="text-emerald-400">clear</span> - Limpar o console do terminal</p>
          </div>
        );
        break;

      case 'whoami':
        output = (
          <div className="text-xs font-mono space-y-1">
            <p className="text-cyan-300 font-bold">{PORTFOLIO_DATA.personal.name}</p>
            <p className="text-slate-300">{PORTFOLIO_DATA.personal.role}</p>
            <p className="text-slate-400">Local: {PORTFOLIO_DATA.personal.location}</p>
            <p className="text-emerald-400">Status: {PORTFOLIO_DATA.personal.statusBadge}</p>
          </div>
        );
        break;

      case 'noc':
        output = (
          <div className="text-xs font-mono space-y-1">
            <p className="text-cyan-300 font-bold">// TELEMETRIA NOC & OPERAÇÃO ISP:</p>
            <p>• Clientes monitorados: <span className="text-emerald-400">21.000+</span></p>
            <p>• Atendimento diário: <span className="text-cyan-400">~25 chamados N1 FTTH</span></p>
            <p>• Ferramentas: <span className="text-cyan-400">PRTG, Grafana, IPAM, Hubsoft</span></p>
            <p>• Ativos configurados: <span className="text-cyan-400">MikroTik, Raisecom, ONTs/OLTs/ONUs</span></p>
          </div>
        );
        break;

      case 'soc':
        output = (
          <div className="text-xs font-mono space-y-1">
            <p className="text-cyan-300 font-bold">// SOC & CIBERSEGURANÇA:</p>
            <p>• Análise de logs, triagem de anomalias e escaneamento defensivo</p>
            <p>• Ferramentas: <span className="text-cyan-400">Nmap, Burp Suite, Wireshark, Zabbix</span></p>
            <p>• SIEM & Correlação: <span className="text-cyan-400">Splunk, Wazuh (Estudos & Labs)</span></p>
            <p>• Prática: <span className="text-emerald-400">TryHackMe & Cisco Networking Academy</span></p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="text-xs font-mono space-y-1">
            <p className="text-cyan-300 font-bold">// STACK PRINCIPAL:</p>
            <p><span className="text-slate-400">Redes:</span> TCP/IP, FTTH, MikroTik, PRTG, Grafana, IPAM, VLAN</p>
            <p><span className="text-slate-400">SecOps:</span> Nmap, Burp Suite, Wireshark, Splunk, Wazuh, Linux</p>
            <p><span className="text-slate-400">Automação:</span> Python, Telegram Bot API, JavaScript, SQL, Git</p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="text-xs font-mono space-y-1">
            <p className="text-cyan-300 font-bold">// LABS E PROJETOS:</p>
            <p>1. <span className="text-emerald-400">Campo-Radar</span> - Bot de telemetria operacional via Telegram</p>
            <p>2. <span className="text-cyan-400">Sistema de Chamados</span> - Gestão interna de tickets e incidentes</p>
            <p>3. <span className="text-cyan-400">TryHackMe Labs</span> - Resolução de desafios de redes e segurança defensiva</p>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="text-xs font-mono space-y-1">
            <p className="text-cyan-300 font-bold">// CONEXÕES:</p>
            <p>• WhatsApp: <a href={PORTFOLIO_DATA.personal.whatsappLink} target="_blank" rel="noreferrer" className="text-emerald-400 underline">{PORTFOLIO_DATA.personal.phone}</a></p>
            <p>• LinkedIn: <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 underline">linkedin.com/in/vfsmachado27</a></p>
            <p>• GitHub: <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noreferrer" className="text-cyan-400 underline">github.com/VfsMachado</a></p>
            <p>• Email: <span className="text-slate-300">{PORTFOLIO_DATA.personal.email}</span></p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        output = (
          <p className="text-rose-400 text-xs font-mono">
            Comando não reconhecido: "{cmd}". Digite <span className="text-cyan-300 font-bold">help</span> para a lista.
          </p>
        );
    }

    setHistory(prev => [...prev, { command: cmd, output }]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    }
  };

  return (
    <section id="terminal" className="py-16 md:py-24 bg-[#060913] text-slate-200 border-b border-cyan-900/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-2">
            <span>&gt;_ SHELL INTERATIVO</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Terminal do Analista
          </h2>
          <p className="text-slate-400 text-sm mt-1 font-mono">
            Interaja com as informações do portfólio através de comandos de console.
          </p>
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap gap-2 mb-4 font-mono text-xs">
          <span className="text-slate-400 py-1">Atalhos rápidos:</span>
          {['help', 'whoami', 'noc', 'soc', 'skills', 'projects', 'contact', 'clear'].map(cmd => (
            <button
              key={cmd}
              onClick={() => handleCommand(cmd)}
              className="px-2.5 py-1 rounded bg-[#0f172a] hover:bg-cyan-950 border border-cyan-900/40 hover:border-cyan-500/50 text-cyan-300 transition-colors"
            >
              &gt; {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Window */}
        <div className="rounded-2xl overflow-hidden border border-cyan-500/40 bg-[#070c16] shadow-2xl shadow-cyan-950/50">
          {/* Title Bar */}
          <div className="bg-[#0b1322] px-4 py-2.5 border-b border-cyan-900/40 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              <span className="font-mono text-xs text-slate-300 ml-2 font-semibold">
                analyst@its-ops:~ (soc-session)
              </span>
            </div>
            <span className="text-[11px] font-mono text-cyan-400">BASH / UTF-8</span>
          </div>

          {/* Console Area */}
          <div className="p-4 sm:p-6 min-h-[300px] max-h-[460px] overflow-y-auto space-y-4 font-mono text-xs sm:text-sm">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-cyan-400 font-bold">analyst@its-ops:~$</span>
                  <span className="text-white font-semibold">{item.command}</span>
                </div>
                <div className="pl-4 py-1 text-slate-300 leading-relaxed border-l-2 border-cyan-500/30">
                  {item.output}
                </div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Prompt Input */}
          <div className="bg-[#090f1d] px-4 py-3 border-t border-cyan-900/40 flex items-center gap-2">
            <span className="text-cyan-400 font-mono font-bold text-xs sm:text-sm">analyst@its-ops:~$</span>
            <input
              type="text"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="digite um comando (ex: whoami, noc, soc, contact)..."
              className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs sm:text-sm placeholder-slate-600 focus:ring-0"
              autoFocus={false}
            />
            <button
              onClick={() => handleCommand(inputVal)}
              className="px-3 py-1 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-xs transition-colors"
            >
              Executar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
