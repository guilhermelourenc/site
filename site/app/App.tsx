import { motion } from "motion/react";
import { GlitchText } from "./components/GlitchText";
import { MatrixRain } from "./components/MatrixRain";
import { Scanline } from "./components/Scanline";
import { Shield, Lock, Terminal, Bug, Code2, Database, Network, Server, User, Wifi, BookOpen, ExternalLink, Calendar, Clock } from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { useState, useEffect } from "react";

function TerminalLine({ text, delay = 0 }: { text: string; delay?: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return visible ? (
    <p className="border-l-2 border-primary pl-4 text-muted-foreground">
      <span className="text-primary">&gt;</span> {text}
    </p>
  ) : null;
}

export default function App() {
  const articles = [
    {
      title: "Threat Intelligence no Contexto Brasileiro: Como Mapear Ameaças Financeiras",
      platform: "Medium",
      date: "Mar 2026",
      readTime: "12 min",
      category: "CTI",
      color: "#00d9ff",
      excerpt: "Uma análise aprofundada sobre como grupos de ameaças visam o setor financeiro brasileiro, com foco em TTPs e indicadores de comprometimento específicos do ecossistema nacional.",
      url: "#",
    },
    {
      title: "CSIRT na Prática: Construindo uma Equipe de Resposta a Incidentes do Zero",
      platform: "LinkedIn",
      date: "Jan 2026",
      readTime: "9 min",
      category: "CSIRT",
      color: "#00ff41",
      excerpt: "Guia prático para estruturar processos, playbooks e ferramentas de um CSIRT corporativo, baseado em experiências reais no setor financeiro.",
      url: "#",
    },
    {
      title: "CloudSecOps: Integrando Segurança em Pipelines Cloud-Native",
      platform: "Medium",
      date: "Out 2025",
      readTime: "15 min",
      category: "CLOUD",
      color: "#f97316",
      excerpt: "Como implementar controles de segurança automatizados em ambientes AWS e Azure, desde IAM até monitoramento contínuo com SIEM na nuvem.",
      url: "#",
    },
    {
      title: "SOC de Alta Maturidade: Métricas que Realmente Importam",
      platform: "LinkedIn",
      date: "Jul 2025",
      readTime: "8 min",
      category: "SOC",
      color: "#facc15",
      excerpt: "MTTD, MTTR e muito além — como medir a efetividade real de um SOC e usar dados para justificar investimentos em segurança para o board.",
      url: "#",
    },
    {
      title: "Análise de Malware Bancário: Dissecando o Ecossistema do Pix Fraud",
      platform: "Medium",
      date: "Abr 2025",
      readTime: "18 min",
      category: "MALWARE",
      color: "#ff0055",
      excerpt: "Reverse engineering de trojans bancários voltados ao Pix, análise de infraestrutura C2 e técnicas de evasão usadas pelos grupos brasileiros.",
      url: "#",
    },
    {
      title: "Purple Team: Unindo Red e Blue para uma Defesa Mais Efetiva",
      platform: "LinkedIn",
      date: "Fev 2025",
      readTime: "11 min",
      category: "PURPLE TEAM",
      color: "#9d00ff",
      excerpt: "Framework para exercícios contínuos de Purple Team, com casos práticos de como as simulações de ataque melhoraram detecções no SIEM em +60%.",
      url: "#",
    },
  ];

  const companies = [
    {
      name: "Itaú Unibanco",
      role: "Cyber Security Incident Responder - CloudSecOps",
      period: "2020 — 2024",
      sector: "FINANCIAL",
      color: "#f97316",
      description: "Resposta a incidentes de segurança em infraestrutura cloud crítica, operações de SecOps e monitoramento contínuo para o maior banco da América Latina.",
      tags: ["Incident Response", "CloudSecOps", "SIEM"],
    },
    {
      name: "Will Bank",
      role: "Cyber Security Incident Responder - SOC/CSIRT & CTI",
      period: "2024 — 2026",
      sector: "FINTECH",
      color: "#facc15",
      description: "Gestão de SOC e CSIRT, inteligência de ameaças (CTI) e resposta a incidentes em ambiente 100% digital de alta demanda transacional.",
      tags: ["SOC", "CSIRT", "CTI"],
    },
    {
      name: "Neon Pagamentos",
      role: "Senior Cyber Security Incident Responder - CSIRT/MRI",
      period: "2026 — Atualmente",
      sector: "FINTECH",
      color: "#93c5fd",
      description: "Liderança técnica em resposta a incidentes e gerenciamento de riscos de segurança, coordenando o CSIRT e processos de MRI na plataforma de pagamentos.",
      tags: ["CSIRT", "MRI", "Risk Management"],
    },
    {
      name: "HP",
      role: "Security Researcher",
      period: "2016 — 2018",
      sector: "TECHNOLOGY",
      color: "#9ca3af",
      description: "Pesquisa de vulnerabilidades em firmware e drivers, CVE disclosures e hardening de endpoints corporativos.",
      tags: ["Firmware", "CVE", "Endpoint"],
    },
    {
      name: "Semantix",
      role: "Cloud Security Engineer",
      period: "2014 — 2016",
      sector: "DATA & AI",
      color: "#a855f7",
      description: "Segurança de ambientes cloud (AWS/GCP), políticas de IAM, criptografia de dados em pipelines de big data.",
      tags: ["Cloud", "IAM", "Big Data"],
    },
  ];

  const projects = [
    {
      title: "ZeroDay Hunter",
      description: "Automated vulnerability scanner with AI-powered exploit generation",
      tags: ["Python", "Machine Learning", "CVE Analysis"],
      severity: "CRITICAL",
    },
    {
      title: "CipherForge",
      description: "Advanced encryption toolkit for secure communications",
      tags: ["Cryptography", "AES-256", "RSA"],
      severity: "HIGH",
    },
    {
      title: "NetGhost",
      description: "Network traffic analyzer with real-time threat detection",
      tags: ["Wireshark", "PCAP", "Intrusion Detection"],
      severity: "MEDIUM",
    },
    {
      title: "ShellCraft",
      description: "Custom shellcode generator and obfuscation framework",
      tags: ["Assembly", "C", "Exploit Dev"],
      severity: "CRITICAL",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      <MatrixRain />
      <Scanline />

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-32 py-16">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">

            {/* Left: Text content */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 min-w-0"
            >
              <div className="mb-4 text-accent">
                <motion.span
                  className="border border-accent px-3 py-1 inline-block"
                  animate={{ borderColor: ["rgba(0,217,255,0.6)", "rgba(0,255,65,0.8)", "rgba(0,217,255,0.6)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  &gt; SYSTEM ACCESS GRANTED
                </motion.span>
              </div>

              {/* Title + Photo side-by-side on desktop */}
              <div className="flex flex-col xl:flex-row xl:items-start gap-8">
                {/* Title block */}
                <div className="flex-1 min-w-0">
                  <h1 className="mb-6" style={{ fontSize: "clamp(2.8rem, 7vw, 6.5rem)", lineHeight: 1, fontWeight: 700 }}>
                    <GlitchText text="CYBER" className="block" />
                    <GlitchText text="SENTINEL" className="block text-accent" />
                  </h1>

                  <div className="space-y-2 mb-8 max-w-lg">
                    <TerminalLine text="Offensive Security Specialist" delay={400} />
                    <TerminalLine text="Certified Ethical Hacker | OSCP | CEH" delay={900} />
                    <TerminalLine text="Threat Intelligence Analyst" delay={1400} />
                    <TerminalLine text="Red Team Lead — 7+ Years Experience" delay={1900} />
                  </div>

                  {/* Stats row */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.2, duration: 0.6 }}
                    className="grid grid-cols-3 gap-4 mb-8 max-w-md"
                  >
                    {[
                      { label: "CVEs Found", value: "47+" },
                      { label: "Bug Bounties", value: "$240K" },
                      { label: "Clients Secured", value: "120+" },
                    ].map((stat) => (
                      <div key={stat.label} className="border border-muted p-3 bg-card/40 text-center">
                        <div className="text-primary" style={{ fontSize: "1.4rem", fontWeight: 700 }}>{stat.value}</div>
                        <div className="text-muted-foreground" style={{ fontSize: "0.65rem" }}>{stat.label}</div>
                      </div>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5, duration: 0.5 }}
                    className="flex gap-4 flex-wrap"
                  >
                    <motion.button
                      className="px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-transparent hover:text-primary transition-all"
                      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 255, 65, 0.5)" }}
                      whileTap={{ scale: 0.95 }}
                    >
                      &gt; DOWNLOAD_CV.exe
                    </motion.button>
                    <motion.button
                      className="px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all"
                      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 217, 255, 0.5)" }}
                      whileTap={{ scale: 0.95 }}
                    >
                      &gt; INITIATE_CONTACT()
                    </motion.button>
                  </motion.div>
                </div>

                {/* Photo — inline beside CYBER SENTINEL on xl, below on smaller */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="flex-shrink-0 flex justify-center xl:justify-start"
                >
                  <div className="relative">
                    {/* Corner brackets */}
                    <div className="absolute inset-0 pointer-events-none z-10">
                      <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
                      <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent" />
                      <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent" />
                      <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />
                    </div>

                    {/* Animated neon glow border */}
                    <motion.div
                      className="absolute inset-[-3px] z-0"
                      animate={{
                        boxShadow: [
                          "0 0 0 1px rgba(0,255,65,0.3), 0 0 20px rgba(0,255,65,0.15)",
                          "0 0 0 1px rgba(0,217,255,0.5), 0 0 30px rgba(0,217,255,0.2)",
                          "0 0 0 1px rgba(0,255,65,0.3), 0 0 20px rgba(0,255,65,0.15)",
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />

                    {/* Photo */}
                    <div className="relative w-56 h-72 sm:w-64 sm:h-80 xl:w-72 xl:h-96 overflow-hidden">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1753545975907-dcb51efdd0d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwcHJvZmVzc2lvbmFsJTIwaGFja2VyJTIwZGFya3xlbnwxfHx8fDE3NzYwMjE5NDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Cybersecurity Professional"
                        className="w-full h-full object-cover object-top"
                        style={{ filter: "brightness(0.85) contrast(1.1) saturate(0.8) hue-rotate(10deg)" }}
                      />
                      {/* Scanlines */}
                      <div className="absolute inset-0 pointer-events-none"
                        style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.18) 2px, rgba(0,0,0,0.18) 4px)" }} />
                      {/* Green fade bottom */}
                      <div className="absolute inset-0 pointer-events-none"
                        style={{ background: "linear-gradient(180deg, transparent 55%, rgba(0,255,65,0.1) 100%)" }} />

                      {/* Top HUD */}
                      <div className="absolute top-0 left-0 right-0 px-3 py-1.5 flex justify-between items-center z-10"
                        style={{ background: "rgba(10,14,23,0.8)", borderBottom: "1px solid rgba(0,255,65,0.3)" }}>
                        <span className="text-primary" style={{ fontSize: "0.55rem" }}>ID: CYB-0x4F3A</span>
                        <motion.span className="text-accent" style={{ fontSize: "0.55rem" }}
                          animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
                          ● LIVE
                        </motion.span>
                      </div>

                      {/* Bottom HUD */}
                      <div className="absolute bottom-0 left-0 right-0 px-3 py-2 z-10"
                        style={{ background: "rgba(10,14,23,0.88)", borderTop: "1px solid rgba(0,255,65,0.3)" }}>
                        <div className="flex items-center gap-2 mb-1">
                          <User className="w-3 h-3 text-primary" />
                          <span className="text-primary" style={{ fontSize: "0.6rem" }}>SENTINEL, Alex</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground" style={{ fontSize: "0.5rem" }}>CLEARANCE: LEVEL_5</span>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <motion.div key={i} className="w-1.5 h-1.5"
                                style={{ background: i <= 4 ? "#00ff41" : "#1a1f2e", boxShadow: i <= 4 ? "0 0 4px #00ff41" : "none" }}
                                animate={{ opacity: [0.6, 1, 0.6] }}
                                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Sweep line */}
                      <motion.div className="absolute left-0 right-0 h-px pointer-events-none"
                        style={{ background: "rgba(0,217,255,0.6)" }}
                        animate={{ top: ["15%", "85%", "15%"], opacity: [0, 0.8, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
                    </div>

                    {/* Side decorations */}
                    <motion.div className="absolute -left-5 top-1/2 -translate-y-1/2 flex flex-col gap-1"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                      {["SYS", "SEC", "NET"].map((label, i) => (
                        <motion.div key={label} className="text-accent"
                          style={{ fontSize: "0.45rem", writingMode: "vertical-rl" }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}>
                          {label}
                        </motion.div>
                      ))}
                    </motion.div>

                    <motion.div className="absolute -right-5 top-1/2 -translate-y-1/2 flex flex-col gap-2 items-center"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
                      <Wifi className="w-3 h-3 text-primary" />
                      <motion.div className="w-px min-h-[50px]"
                        style={{ background: "linear-gradient(to bottom, transparent, rgba(0,255,65,0.6), transparent)" }}
                        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.8, repeat: Infinity }} />
                      <Shield className="w-3 h-3 text-accent" />
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Articles Section */}
        <section className="py-20 px-6 md:px-16 lg:px-32">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-3 text-accent border-b border-accent pb-4">
              <span className="text-4xl md:text-6xl">&gt; ARTIGOS_PUBLICADOS</span>
            </h2>
            <p className="text-muted-foreground mb-12" style={{ fontSize: "0.75rem" }}>
              &gt; Conhecimento documentado e compartilhado // Published intelligence
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {articles.map((article, index) => (
                <motion.a
                  key={article.title}
                  href={article.url}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, boxShadow: `0 0 28px ${article.color}28` }}
                  className="border border-muted bg-card/40 backdrop-blur-sm flex flex-col group cursor-pointer transition-all"
                  style={{ borderTopColor: article.color, borderTopWidth: "2px" }}
                >
                  <div className="p-5 flex flex-col flex-1">
                    {/* Top meta row */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="px-2 py-0.5 border"
                        style={{ borderColor: article.color, color: article.color, fontSize: "0.55rem" }}
                      >
                        {article.category}
                      </span>
                      <span className="text-muted-foreground" style={{ fontSize: "0.55rem" }}>
                        {article.platform}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="mb-3 leading-snug transition-colors group-hover:text-accent"
                      style={{ fontSize: "0.85rem", fontWeight: 600, color: article.color }}
                    >
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-muted-foreground leading-relaxed flex-1 mb-4" style={{ fontSize: "0.72rem" }}>
                      {article.excerpt}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-muted">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span style={{ fontSize: "0.6rem" }}>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span style={{ fontSize: "0.6rem" }}>{article.readTime}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 transition-colors group-hover:text-primary text-muted-foreground">
                        <BookOpen className="w-3 h-3" />
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Companies / Experience Section */}
        <section className="py-20 px-6 md:px-16 lg:px-32">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-3 text-primary border-b border-primary pb-4">
              <span className="text-4xl md:text-6xl">&gt; OPERATIONS_HISTORY</span>
            </h2>
            <p className="text-muted-foreground mb-12" style={{ fontSize: "0.75rem" }}>
              &gt; Empresas onde missões foram conduzidas // Classified deployment records
            </p>

            <div className="flex flex-col gap-4">
              {companies.map((company, index) => (
                <motion.div
                  key={company.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.5 }}
                  whileHover={{ x: 6, boxShadow: `0 0 24px ${company.color}22` }}
                  className="border border-muted bg-card/40 backdrop-blur-sm group cursor-default transition-all"
                  style={{ borderLeftColor: company.color, borderLeftWidth: "3px" }}
                >
                  <div className="p-5 flex flex-col md:flex-row md:items-center gap-4">
                    {/* Index + company name */}
                    <div className="flex-shrink-0 w-full md:w-64">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-muted-foreground" style={{ fontSize: "0.6rem" }}>
                          #{String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="px-2 py-0.5 text-xs border"
                          style={{ borderColor: company.color, color: company.color, fontSize: "0.55rem" }}
                        >
                          {company.sector}
                        </span>
                      </div>
                      <h3
                        className="transition-colors"
                        style={{ fontSize: "1.15rem", fontWeight: 700, color: company.color }}
                      >
                        {company.name}
                      </h3>
                    </div>

                    {/* Role + period */}
                    <div className="flex-shrink-0 w-full md:w-56 border-l border-muted pl-4">
                      <div className="text-foreground mb-0.5" style={{ fontSize: "0.8rem" }}>
                        {company.role}
                      </div>
                      <div className="flex items-center gap-2">
                        <motion.div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: company.color }}
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.3 }}
                        />
                        <span className="text-muted-foreground" style={{ fontSize: "0.65rem" }}>{company.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="flex-1 border-l border-muted pl-4">
                      <p className="text-muted-foreground mb-3 leading-relaxed" style={{ fontSize: "0.75rem" }}>
                        {company.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {company.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-secondary border border-muted text-foreground"
                            style={{ fontSize: "0.6rem" }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right indicator */}
                    <div className="hidden md:flex flex-col items-center gap-1 flex-shrink-0 ml-2">
                      <motion.div
                        className="w-px h-10"
                        style={{ background: `linear-gradient(to bottom, transparent, ${company.color}, transparent)` }}
                        animate={{ opacity: [0.2, 0.8, 0.2] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      />
                      <Terminal className="w-4 h-4" style={{ color: company.color }} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section className="min-h-screen py-20 px-6 md:px-16 lg:px-32">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-12 text-primary border-b border-primary pb-4">
              <span className="text-4xl md:text-6xl">&gt; CLASSIFIED_PROJECTS</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(0, 255, 65, 0.3)" }}
                  className="border border-muted p-6 bg-card/50 backdrop-blur-sm group cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl text-primary group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <span
                      className={`px-2 py-1 text-xs border ${
                        project.severity === "CRITICAL"
                          ? "border-destructive text-destructive"
                          : project.severity === "HIGH"
                          ? "border-primary text-primary"
                          : "border-accent text-accent"
                      }`}
                    >
                      {project.severity}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs bg-secondary border border-muted text-foreground"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 text-accent group-hover:text-primary transition-colors">
                    &gt; ACCESS_FILE_
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      █
                    </motion.span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section className="min-h-[60vh] py-20 px-6 md:px-16 lg:px-32 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h2 className="mb-8 text-destructive border-b border-destructive pb-4">
              <span className="text-4xl md:text-6xl">&gt; ESTABLISH_CONNECTION</span>
            </h2>

            <div className="space-y-4 mb-8">
              <motion.a
                href="#"
                className="block border border-primary p-4 hover:bg-primary/10 transition-all group"
                whileHover={{ x: 10, borderColor: "rgba(0, 255, 65, 1)" }}
              >
                <span className="text-primary group-hover:text-accent">
                  &gt; EMAIL: sentinel@cyberdefense.io
                </span>
              </motion.a>
              <motion.a
                href="#"
                className="block border border-accent p-4 hover:bg-accent/10 transition-all group"
                whileHover={{ x: 10, borderColor: "rgba(0, 217, 255, 1)" }}
              >
                <span className="text-accent group-hover:text-primary">
                  &gt; GITHUB: github.com/cybersentinel
                </span>
              </motion.a>
              <motion.a
                href="#"
                className="block border border-muted p-4 hover:bg-muted/10 transition-all group"
                whileHover={{ x: 10, borderColor: "rgba(0, 255, 65, 0.8)" }}
              >
                <span className="text-muted-foreground group-hover:text-primary">
                  &gt; LINKEDIN: linkedin.com/in/cybersentinel
                </span>
              </motion.a>
            </div>

            <div className="border-t border-muted pt-8 text-muted-foreground">
              <p>&gt; [TRANSMISSION_END]</p>
              <p className="mt-2">
                &gt; System Status: <span className="text-primary">OPERATIONAL</span>
              </p>
              <p className="mt-1">
                &gt; Security Clearance: <span className="text-accent">LEVEL_5</span>
              </p>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}