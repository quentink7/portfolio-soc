import React, { useState } from 'react';
import { Menu, X, ExternalLink, Mail, Shield, Terminal, AlertTriangle, Activity } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Tous');

  const projects = [
    {
      id: 1,
      title: 'SOC Home Lab — Splunk Enterprise',
      category: 'SOC / Blue Team',
      badge: 'FEATURED',
      badgeColor: 'bg-blue-600',
      description: "Deploiement d'un SOC complet sur reseau LAN physique. SIEM Splunk Enterprise + Sysmon SwiftOnSecurity + Universal Forwarder macOS. Dashboard temps reel, simulation MITRE ATT&CK T1059.001, detection et alerte Severity HIGH.",
      tech: ['Splunk', 'Sysmon', 'MITRE ATT&CK', 'SPL', 'Windows Security', 'Blue Team'],
      mitre: 'T1059.001',
      repo: 'https://github.com/quentink7/SOC--splunk-lab',
    },
    {
      id: 2,
      title: 'Audit Securite Web — OWASP Juice Shop',
      category: 'Web Security',
      badge: 'AUDIT',
      badgeColor: 'bg-emerald-600',
      description: "Audit complet sur OWASP Juice Shop. SQLi et XSS critiques avec Burp Suite. Rapport d'audit professionnel avec findings et recommandations.",
      tech: ['Burp Suite', 'SQL Injection', 'XSS', 'OWASP Top 10'],
      mitre: 'T1190',
      repo: 'https://github.com/quentink7/owasp-juiceshop-audit',
    },
    {
      id: 3,
      title: 'Simulation Phishing — GoPhish',
      category: 'Security Awareness',
      badge: 'SIMULATION',
      badgeColor: 'bg-amber-600',
      description: "Campagne de phishing simulee avec GoPhish. Clone de page Microsoft, email template, collecte de credentials. Test de vigilance utilisateur.",
      tech: ['GoPhish', 'Kali Linux', 'Social Engineering', 'SMTP'],
      mitre: 'T1566',
      repo: 'https://github.com/quentink7/home-lab-pentest',
    },
    {
      id: 4,
      title: 'Agent IA WhatsApp',
      category: 'Automation',
      badge: 'AUTOMATION',
      badgeColor: 'bg-purple-600',
      description: "Assistant personnel via WhatsApp gerant des emails Gmail. Architecture N8n, Twilio, OpenAI et Gmail OAuth.",
      tech: ['N8n', 'Twilio', 'OpenAI', 'Gmail API', 'OAuth2'],
      repo: 'https://github.com/quentink7/whatsapp-ai-automation',
    },
  ];

  const filters = ['Tous', 'SOC / Blue Team', 'Web Security', 'Security Awareness', 'Automation'];
  const filtered = activeFilter === 'Tous' ? projects : projects.filter(p => p.category === activeFilter);

  const skills = {
    'SOC & Blue Team': ['Splunk SIEM', 'Sysmon', 'Log Analysis', 'Alert Triage', 'SPL', 'Incident Detection'],
    'Frameworks': ['MITRE ATT&CK', 'OWASP Top 10', 'CVSS', 'Kill Chain'],
    'Outils': ['Burp Suite', 'GoPhish', 'Kali Linux', 'Nmap', 'OpenVAS'],
    'Techniques': ['Python', 'Linux/Bash', 'SSH Tunneling', 'API Integration'],
    'Certifications': ['Google Cybersecurity Certificate', 'CompTIA Security+ (en cours)'],
  };

  const stats = [
    { label: 'Projets', value: '4+' },
    { label: 'Techniques MITRE', value: '3' },
    { label: 'Outils', value: '12+' },
    { label: 'Objectif', value: 'SOC' },
  ];

  const borderColors = {
    'SOC / Blue Team': 'border-l-blue-500',
    'Web Security': 'border-l-emerald-500',
    'Security Awareness': 'border-l-amber-500',
    'Automation': 'border-l-purple-500',
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Shield size={22} className="text-blue-500" />
            <span className="text-lg font-bold text-white">Quentin<span className="text-blue-500">.</span>SOC</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-blue-400 transition-colors">A propos</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projets</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Competences</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
          <a href="mailto:kquentin270@gmail.com" className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
            <Mail size={15} /> Disponible
          </a>
          <button className="md:hidden text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row md:items-center gap-12">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-950 border border-blue-800 rounded-full text-blue-400 text-xs font-medium mb-6">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              Disponible - Recherche SOC Analyst
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Quentin Kabore<br />
              <span className="text-blue-500">SOC Analyst</span><br />
              <span className="text-slate-400 text-3xl font-normal">en devenir</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
              Competences SOC sur home lab physique - SIEM, detection MITRE ATT&CK, analyse de logs. Google Cybersecurity Certificate obtenu.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a href="#projects" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
                <Terminal size={18} /> Voir mes projets
              </a>
              <a href="#contact" className="px-6 py-3 border border-slate-700 hover:border-blue-500 text-slate-300 hover:text-blue-400 rounded-lg font-medium transition-colors">
                Me contacter
              </a>
            </div>
          </div>
          <div className="md:w-72 bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5 text-xs text-slate-500 font-mono">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              SOC_LAB - ONLINE
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-slate-800 rounded-xl p-4">
                  <div className="text-2xl font-bold text-blue-400 mb-1">{s.value}</div>
                  <div className="text-xs text-slate-500 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-slate-800 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-12">A propos</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-lg font-semibold text-slate-200 mb-4">Profil</h3>
              <p className="text-slate-400 mb-4 leading-relaxed">Etudiant en cybersecurite avec le Google Cybersecurity Certificate, specialise dans la detection et reponse a incidents (Blue Team / SOC). Je construis des projets reels sur home lab pour developper des competences applicables en entreprise.</p>
              <p className="text-slate-400 leading-relaxed">Lab physique (Windows + Mac M2) : SIEM Splunk, Sysmon, analyse de logs, simulation MITRE ATT&CK et regles SPL.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-200 mb-4">Objectifs</h3>
              <ul className="space-y-3">
                {[
                  [true,  'Google Cybersecurity Certificate - obtenu'],
                  [true,  'SOC Home Lab Splunk operationnel'],
                  [true,  'Detection MITRE T1059.001 validee'],
                  [false, 'CompTIA Security+ - en preparation'],
                  [false, 'Poste SOC Analyst'],
                ].map(([done, text], i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${done ? 'bg-emerald-900 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
                      {done ? 'v' : 'o'}
                    </span>
                    <span className={done ? 'text-slate-300' : 'text-slate-500'}>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="border-t border-slate-800 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Projets</h2>
          <p className="text-slate-400 mb-8">Projets pratiques sur home lab physique</p>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map(f => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeFilter === f ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="grid gap-6">
            {filtered.map((project) => (
              <div key={project.id} className={`bg-slate-900 rounded-2xl border-l-4 ${borderColors[project.category] || 'border-l-slate-700'} border border-slate-800 p-8`}>
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                    <span className="text-sm text-slate-500">{project.category}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {project.mitre && (
                      <span className="px-2 py-1 bg-slate-800 border border-slate-700 text-slate-400 rounded text-xs font-mono">
                        MITRE {project.mitre}
                      </span>
                    )}
                    <span className={`px-3 py-1 ${project.badgeColor} text-white rounded-full text-xs font-bold`}>
                      {project.badge}
                    </span>
                  </div>
                </div>
                <p className="text-slate-400 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs border border-slate-700">{tech}</span>
                  ))}
                </div>
                <a href={project.repo} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-colors border border-slate-700">
                  <ExternalLink size={16} /> Voir sur GitHub
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="border-t border-slate-800 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-12">Competences</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-xs border border-slate-700">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-slate-800 py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950 border border-emerald-800 rounded-full text-emerald-400 text-xs font-medium mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            Disponible pour opportunites SOC
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Me contacter</h2>
          <p className="text-slate-400 mb-12 max-w-lg mx-auto">A la recherche d'une opportunite en cybersecurite - SOC Analyst, Blue Team ou stage.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="mailto:kquentin270@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
              <Mail size={18} /> kquentin270@gmail.com
            </a>
            <a href="https://github.com/quentink7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 rounded-lg transition-colors">
              <ExternalLink size={18} /> GitHub
            </a>
            <a href="https://linkedin.com/in/quentin-kabore-a247b619a" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 rounded-lg transition-colors">
              <ExternalLink size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-8 text-center text-slate-600 text-sm">
        <p>2026 Quentin Kabore - Portfolio SOC et Cybersecurite</p>
      </footer>
    </div>
  );
}
