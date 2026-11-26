export interface Project {
  id: string;
  title: string;
  category: 'soc-noc' | 'automation' | 'dev';
  categoryLabel: string;
  description: string;
  highlights: string[];
  techs: string[];
  metrics?: string;
  demoLink?: string;
  codeLink?: string;
  badge?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    level?: 'Avançado' | 'Prático' | 'Estudando / Em aprofundamento';
    tags?: string[];
  }[];
}

export interface TimelineItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string[];
  technologies: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  status: 'Concluído' | 'Em andamento' | 'Trilha Prática';
  year?: string;
  badgeUrl?: string;
  link?: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Victor Fernando Silva Machado Evangelista",
    shortName: "Victor Fernando",
    role: "Analista de Suporte de Redes N1 | Transição para SOC / NOC / Cibersegurança",
    headline: "Operações de Redes, Monitoramento Proativo & Defesa Cibernética",
    statusBadge: "OPERATIONAL // DISPONÍVEL PARA OPORTUNIDADES N1 / JÚNIOR",
    location: "Salvador, BA - Brasil",
    email: "vfsmachado27@gmail.com",
    phone: "(71) 99368-8502",
    whatsappLink: "https://wa.me/5571993688502",
    linkedin: "https://linkedin.com/in/vfsmachado27",
    github: "https://github.com/VfsMachado",
    tryhackme: "https://tryhackme.com/p/VfsMachado",
    bio: [
      "Profissional de TI com experiência prática diária em suporte técnico, infraestrutura de redes FTTH e monitoramento de ambientes de provedores de internet (ISP) atendendo mais de 21 mil clientes.",
      "Vivência com diagnóstico em primeiro nível, administração de endereçamento IP (IPAM), configuração de ativos (MikroTik, Raisecom, ONTs/OLTs) e monitoramento contínuo com PRTG e Grafana.",
      "Unindo a base sólida de desenvolvimento de software (Python, JavaScript, PHP, SQL) e capacitação em cibersegurança (Cisco Networking Academy, TryHackMe, Nmap, Burp Suite, Zabbix e estudos de Wazuh/Splunk) para atuar com excelência em centros de operações de segurança e redes (SOC/NOC)."
    ]
  },

  telemetry: [
    { label: "Operação ISP", value: "21k+ Clientes", detail: "Monitoramento e suporte contínuo" },
    { label: "Atendimento N1", value: "~25 Chamados/dia", detail: "Diagnóstico e resolução FTTH" },
    { label: "Ferramentas NOC", value: "PRTG & Grafana", detail: "Acompanhamento de telemetria e alertas" },
    { label: "Configuração de Ativos", value: "MikroTik & OLTs", detail: "Configurações semanais de rede" },
    { label: "Automação", value: "Bots & Scripts", detail: "Python e Telegram Bot para campo" }
  ],

  skillCategories: [
    {
      title: "NOC & Infraestrutura de Redes",
      icon: "network",
      description: "Operação, monitoramento e diagnóstico de redes de alta escala.",
      skills: [
        { name: "TCP/IP & Subnetting", level: "Prático" },
        { name: "PRTG Network Monitor", level: "Prático" },
        { name: "Grafana Dashboards", level: "Prático" },
        { name: "MikroTik RouterOS", level: "Prático" },
        { name: "Redes FTTH (OLT / ONT / ONU)", level: "Prático" },
        { name: "Equipamentos Raisecom", level: "Prático" },
        { name: "Gestão IPAM", level: "Prático" },
        { name: "VLANs & Roteamento", level: "Prático" },
        { name: "Zabbix", level: "Prático" }
      ]
    },
    {
      title: "SOC & Cibersegurança Defensiva",
      icon: "shield",
      description: "Análise de segurança, monitoramento de anomalias e resposta a incidentes.",
      skills: [
        { name: "Fundamentos de SOC & Blue Team", level: "Prático" },
        { name: "Análise de Incidentes & Anomalias", level: "Prático" },
        { name: "Nmap Network Scanner", level: "Prático" },
        { name: "Burp Suite (Análise Web)", level: "Prático" },
        { name: "Wireshark (Captura de Pacotes)", level: "Prático" },
        { name: "Splunk (SIEM)", level: "Estudando / Em aprofundamento" },
        { name: "Wazuh (SIEM / EDR Open Source)", level: "Estudando / Em aprofundamento" },
        { name: "Prática em Labs (TryHackMe)", level: "Prático" },
        { name: "Boas Práticas & Hardening", level: "Prático" }
      ]
    },
    {
      title: "Sistemas Operacionais & Ambientes",
      icon: "server",
      description: "Administração e manipulação de ambientes de infraestrutura.",
      skills: [
        { name: "Linux (Debian / Ubuntu / CLI)", level: "Prático" },
        { name: "Windows & Active Directory Basics", level: "Prático" },
        { name: "SSH, FTP & Serviços de Rede", level: "Prático" },
        { name: "Git & Controle de Versão", level: "Avançado" },
        { name: "Virtualização & Labs Locais", level: "Prático" }
      ]
    },
    {
      title: "Programação & Automação de SecOps",
      icon: "code",
      description: "Criação de ferramentas internas, bots de alerta e manipulação de dados.",
      skills: [
        { name: "Python (Scripts & Automação)", level: "Prático" },
        { name: "JavaScript / TypeScript", level: "Avançado" },
        { name: "Telegram Bot API (Alertas)", level: "Prático" },
        { name: "PHP & Laravel", level: "Prático" },
        { name: "SQL & Bancos Relacionais", level: "Prático" },
        { name: "Integração de APIs REST", level: "Avançado" }
      ]
    },
    {
      title: "Metodologias & Gestão de Incidentes",
      icon: "clipboard",
      description: "Atendimento, documentação técnica e escalonamento estruturado.",
      skills: [
        { name: "Help Desk & Suporte Multicanal", level: "Prático" },
        { name: "Classificação & Escalonamento", level: "Prático" },
        { name: "Cumprimento de SLA", level: "Prático" },
        { name: "Hubsoft & Monday", level: "Prático" },
        { name: "Documentação de Processos Técnicos", level: "Prático" },
        { name: "Comunicação com Equipes Especializadas", level: "Prático" }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "campo-radar",
      title: "Campo-Radar | Monitoramento em Tempo Real",
      category: "automation",
      categoryLabel: "Automação & Operações NOC",
      badge: "PROJETO REAL EM PRODUÇÃO",
      description: "Sistema para acompanhamento e monitoramento de equipes de campo em tempo real, integrando telemetria operacional com bot automatizado no Telegram.",
      highlights: [
        "Integração com Telegram Bot API para alertas em tempo real e agilidade de comunicação.",
        "Validado com 6 usuários distribuídos em 3 equipes operacionais de campo.",
        "Redução do tempo de resposta a falhas e melhoria no controle operacional."
      ],
      techs: ["JavaScript", "Node.js", "Telegram Bot API", "Webhooks", "JSON"],
      demoLink: "https://t.me/RadarITSBot",
      codeLink: "https://github.com/VfsMachado/campo-radar"
    },
    {
      id: "sistema-chamados",
      title: "Sistema de Chamados Técnicos",
      category: "soc-noc",
      categoryLabel: "ITSM & Help Desk",
      badge: "PILOTO INTERNO",
      description: "Ferramenta desenvolvida para abertura, registro, classificação e acompanhamento de chamados e incidentes técnicos internos.",
      highlights: [
        "Estruturação do fluxo de atendimento e triagem de solicitações da equipe.",
        "Implementação e uso em projeto piloto interno com acompanhamento de demandas.",
        "Foco em usabilidade e organização de logs de incidentes."
      ],
      techs: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Gestão de Incidentes"],
      demoLink: "https://vfsmachado.github.io/AtendimentoChamados-vfsmachado/",
      codeLink: "https://github.com/VfsMachado/AtendimentoChamados-vfsmachado"
    },
    {
      id: "tryhackme-labs",
      title: "Laboratórios Práticos de Cibersegurança (TryHackMe)",
      category: "soc-noc",
      categoryLabel: "SOC & Blue Team",
      badge: "EM ANDAMENTO",
      description: "Prática contínua em ambientes controlados focando em fundamentos de redes defensivas, enumeração com Nmap, análise de tráfego e resposta a incidentes.",
      highlights: [
        "Resolução de salas de fundamentos de segurança de redes e análise de vulnerabilidades.",
        "Uso de ferramentas como Nmap, Wireshark e Burp Suite.",
        "Estudo de táticas defensivas e triagem de anomalias em sistemas operacionais."
      ],
      techs: ["TryHackMe", "Linux", "Nmap", "Wireshark", "Burp Suite", "TCP/IP"],
      demoLink: "https://tryhackme.com/p/VfsMachado",
      codeLink: "https://github.com/VfsMachado"
    },
    {
      id: "dashboard-objetivo",
      title: "Painel de Observabilidade & Métricas",
      category: "dev",
      categoryLabel: "Desenvolvimento & Dashboard",
      description: "MVP de dashboard interativo para consolidação de indicadores operacionais e métricas de desempenho.",
      highlights: [
        "Visualização clara de dados e indicadores em tempo real.",
        "Interface moderna e adaptável a diferentes dispositivos.",
        "Estruturação limpa de componentes reativos."
      ],
      techs: ["JavaScript", "HTML5", "CSS3", "UI/UX", "Data Visualization"],
      demoLink: "https://vfsmachado.github.io/Dashboard-objetivoSistemas/",
      codeLink: "https://github.com/VfsMachado/Dashboard-objetivoSistemas"
    },
    {
      id: "teste-automind",
      title: "CLI de Cadastro & Processamento Estruturado",
      category: "automation",
      categoryLabel: "Automação & Terminal",
      description: "Aplicação console desenvolvida para automação de cadastros e tratamento de fluxos de entrada no terminal.",
      highlights: [
        "Lógica orientada a objetos e validação rigorosa de entradas de dados.",
        "Estrutura robusta para manipulação de registros de sistema."
      ],
      techs: ["C#", ".NET", "Console CLI", "POO"],
      demoLink: "https://vfsmachado.github.io/testeVagaAutomind/",
      codeLink: "https://github.com/VfsMachado/testeVagaAutomind"
    },
    {
      id: "cadastro-produtos",
      title: "Aplicação Web Full Stack de Registros",
      category: "dev",
      categoryLabel: "Engenharia de Software",
      description: "Aplicação construída com validação de dados em múltiplos níveis e persistência estruturada.",
      highlights: [
        "Arquitetura modular de dados e interface fluida.",
        "Demonstração de versatilidade em lógica de programação."
      ],
      techs: ["C#", "HTML5", "CSS3", "JavaScript"],
      demoLink: "https://vfsmachado.github.io/CadastroeListagemProdutos/",
      codeLink: "https://github.com/VfsMachado/CadastroeListagemProdutos"
    }
  ] as Project[],

  timeline: [
    {
      period: "2025 - Presente",
      role: "Suporte Técnico de Redes N1",
      company: "ITS Brasil",
      location: "Salvador, BA",
      type: "Presencial / Operação de Rede ISP",
      description: [
        "Diagnóstico e resolução multicanal de aproximadamente 25 chamados diários de conectividade FTTH.",
        "Monitoramento contínuo da infraestrutura de rede através do PRTG e Grafana, acompanhando eventos, alertas e limites operacionais.",
        "Tratamento e identificação de incidentes de rede prestando suporte a uma base de aproximadamente 21 mil clientes.",
        "Administração de endereçamento IP e ativos com ferramentas de IPAM.",
        "Configuração semanal de ativos de rede incluindo roteadores MikroTik, switches Raisecom, OLTs, ONTs e ONUs.",
        "Classificação e escalonamento técnico de 5 a 7 chamados diários para equipes especializadas N2/Engenharia."
      ],
      technologies: ["PRTG", "Grafana", "MikroTik", "FTTH", "Raisecom", "IPAM", "ONT/OLT", "TCP/IP", "Hubsoft"]
    },
    {
      period: "2024 - 2025",
      role: "Jovem Aprendiz – Auxiliar de Redes",
      company: "ITS Brasil",
      location: "Salvador, BA",
      type: "Presencial",
      description: [
        "Abertura, registro e acompanhamento de solicitações em sistema de Help Desk.",
        "Apoio a atividades de infraestrutura FTTH (cabeamento, identificação de ativos e conferência de equipamentos).",
        "Participação nas rotinas de monitoramento de conectividade e suporte às equipes operacionais.",
        "Desenvolvimento prático acelerado em redes de computadores e atendimento técnico especializado."
      ],
      technologies: ["Help Desk", "FTTH", "Cabeamento Estruturado", "Conectividade", "Documentação"]
    }
  ] as TimelineItem[],

  education: [
    {
      institution: "Centro Universitário Jorge Amado (UNIJORGE)",
      degree: "Bacharelado em Ciência da Computação",
      status: "Cursando",
      period: "Previsão de Conclusão: 2027"
    },
    {
      institution: "SENAI / Instituição Técnica",
      degree: "Técnico em Automação Industrial",
      status: "Cursando",
      period: "Em andamento"
    }
  ],

  certifications: [
    {
      title: "Introdução à Cibersegurança",
      issuer: "Cisco Networking Academy",
      status: "Concluído",
      description: "Fundamentos de segurança defensiva, ameaças cibernéticas, princípios de confidencialidade/integridade/disponibilidade e medidas de proteção."
    },
    {
      title: "Infraestrutura de Redes",
      issuer: "Unifel",
      status: "Concluído",
      description: "Conceitos fundamentais de redes de comunicação, arquitetura física e lógica, protocolos e meios de transmissão."
    },
    {
      title: "Trilha Prática de Cibersegurança",
      issuer: "TryHackMe",
      status: "Em andamento",
      description: "Laboratórios práticos de análise de vulnerabilidades, escaneamento de portas com Nmap, fundamentos de Blue Team e triagem de segurança."
    },
    {
      title: "Aprofundamento em SIEM & Observabilidade",
      issuer: "Splunk / Wazuh / Zabbix Labs",
      status: "Trilha Prática",
      description: "Estudo prático de ingestão de logs, criação de regras de correlação, detecção de ameaças e painéis de observabilidade para SOC/NOC."
    }
  ] as Certification[]
};
