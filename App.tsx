
import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ChevronRight, 
  Download,
  Menu,
  X,
  ShieldCheck,
  Code2,
  Lock,
  Terminal as TerminalIcon,
  Layout,
  Database,
  Smartphone,
  Send
} from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES, PROJECTS, EXPERIENCES, CERTIFICATIONS } from './constants';

const Navbar = ({ onNavClick }: { onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleMobileClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    onNavClick(e, href);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-indigo-500" />
            <a href="#" className="text-xl font-bold tracking-tight text-white uppercase mono">NA<span className="text-indigo-500">.</span></a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => onNavClick(e, link.href)}
                  className="text-slate-300 hover:text-indigo-400 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-slate-900 border-b border-slate-800`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleMobileClick(e, link.href)}
              className="text-slate-300 hover:text-indigo-400 block px-3 py-2 rounded-md text-base font-medium cursor-pointer"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle }: { children?: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
      {children}
      <span className="text-indigo-500">.</span>
    </h2>
    {subtitle && <p className="text-slate-400 max-w-2xl">{subtitle}</p>}
    <div className="w-20 h-1.5 bg-indigo-600 rounded-full mt-4"></div>
  </div>
);

const App: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    // Open the Google Drive link in a new tab for download/viewing
    window.open(PERSONAL_INFO.cvLink, '_blank');
  };

  return (
    <div className="min-h-screen">
      <Navbar onNavClick={handleNavClick} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
              <TerminalIcon className="w-4 h-4" />
              <span>Available for Internship & Roles</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
              I build <span className="gradient-text">secure</span> & <br className="hidden md:block" />
              scalable applications.
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              Hi, I'm <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>, 
              a {PERSONAL_INFO.title} specialized in {PERSONAL_INFO.specialization}.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-indigo-600/20 flex items-center gap-2 cursor-pointer">
                Hire Me <ChevronRight className="w-4 h-4" />
              </a>
              <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg transition-all border border-slate-700 flex items-center gap-2 cursor-pointer">
                View Projects <Code2 className="w-4 h-4" />
              </a>
            </div>
            
            <div className="mt-16 flex gap-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer"><Github className="w-6 h-6" /></a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="w-6 h-6" /></a>
              <a href={`mailto:${PERSONAL_INFO.email}`}><Mail className="w-6 h-6" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-900/50 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-indigo-500/10 border border-indigo-500/20 overflow-hidden flex items-center justify-center p-8">
                <Lock className="w-full h-full text-indigo-500/20 absolute -right-10 -bottom-10 rotate-12" />
                <div className="relative z-10 text-center">
                    <p className="text-indigo-400 mono mb-2">class Nesrellah Adem &#123;</p>
                    <p className="text-slate-300 ml-4 mb-1 italic">// 4th Year SE Student</p>
                    <p className="text-slate-300 ml-4 mb-1">focus: "Cybersecurity";</p>
                    <p className="text-slate-300 ml-4 mb-1">location: "Addis Ababa";</p>
                    <p className="text-slate-300 ml-4 mb-1">codingSince: 2023;</p>
                    <p className="text-indigo-400 mono">&#125;</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 p-6 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl hidden lg:block">
                  <p className="text-indigo-500 font-bold text-2xl">BSc.</p>
                  <p className="text-slate-400 text-xs">Software Engineering</p>
              </div>
            </div>
            <div>
              <SectionHeading subtitle="Based in Addis Ababa, Ethiopia">About Me</SectionHeading>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                {PERSONAL_INFO.summary}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-slate-950/50 border border-slate-800">
                    <h4 className="text-white font-bold mb-1">Education</h4>
                    <p className="text-slate-400 text-sm">Addis Ababa University</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-950/50 border border-slate-800">
                    <h4 className="text-white font-bold mb-1">Focus</h4>
                    <p className="text-slate-400 text-sm">Web Security & APIs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Comprehensive toolset for full-stack development and security analysis">Technical Stack</SectionHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div key={idx} className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all hover:shadow-2xl hover:shadow-indigo-500/5">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{cat.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="px-3 py-1 rounded-md bg-slate-800 text-slate-300 text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-slate-900/50 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="My professional and academic journey in software engineering">Experience</SectionHeading>
          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="relative pl-8 border-l-2 border-slate-800 pb-8 last:pb-0">
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-slate-950"></div>
                <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 ml-4 hover:border-indigo-500/30 transition-all">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                      <p className="text-indigo-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.description.map((item, iIdx) => (
                      <li key={iIdx} className="flex gap-2 text-slate-400 text-sm">
                        <span className="text-indigo-500 mt-1.5">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div className="mb-4 md:mb-0">
               <SectionHeading subtitle="Selection of systems I've developed using modern frameworks">Projects</SectionHeading>
            </div>
            <a 
              href={PERSONAL_INFO.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all group font-bold text-sm shadow-xl shadow-indigo-600/20"
            >
              <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Explore My GitHub Profile</span>
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <div key={idx} className="group flex flex-col h-full rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden hover:border-indigo-500/50 transition-all">
                <div className="h-48 bg-indigo-900/20 flex items-center justify-center p-8 overflow-hidden">
                   <div className="transform group-hover:scale-110 transition-transform duration-500">
                        {project.title.includes("Task") && <Layout className="w-16 h-16 text-indigo-500/40" />}
                        {project.title.includes("Shop") && <Database className="w-16 h-16 text-indigo-500/40" />}
                        {project.title.includes("Gym") && <Smartphone className="w-16 h-16 text-indigo-500/40" />}
                   </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-indigo-400 text-xs font-bold uppercase mb-4 tracking-widest">{project.role}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold uppercase">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 bg-slate-800 text-indigo-400 rounded-lg font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all group-hover:shadow-lg group-hover:shadow-indigo-600/10"
                  >
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Education Section */}
      <section id="certifications" className="py-20 bg-slate-900/50 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <SectionHeading>Education</SectionHeading>
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <TerminalIcon className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">BSc. in Software Engineering</h3>
                <p className="text-indigo-400 font-medium mb-4">Addis Ababa University</p>
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                  <MapPin className="w-4 h-4" /> 6 Kilo, Addis Ababa
                </div>
                <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase">
                  Expected Graduation: 2026
                </div>
              </div>
            </div>
            <div>
              <SectionHeading>Certifications</SectionHeading>
              <div className="space-y-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <a 
                    key={idx} 
                    href={cert.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500 transition-all group"
                  >
                    <div>
                      <h4 className="text-white font-bold group-hover:text-indigo-400 transition-colors">{cert.name}</h4>
                      <p className="text-slate-400 text-sm">{cert.issuer}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-500 text-xs font-bold uppercase tracking-widest">{cert.status}</span>
                      <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-indigo-500 transition-colors" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-3xl p-8 md:p-12 border border-slate-800 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
                 <div className="absolute top-0 left-1/4 w-32 h-32 bg-indigo-600 rounded-full blur-3xl"></div>
                 <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-purple-600 rounded-full blur-3xl"></div>
            </div>

            <SectionHeading subtitle="Interested in collaborating or hiring for a role? Feel free to reach out.">Get In Touch</SectionHeading>
            
            <div className="flex flex-col items-center gap-8">
              <div className="flex flex-wrap justify-center gap-6">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800 hover:border-indigo-500 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-slate-400 text-xs uppercase font-bold tracking-widest">Email</p>
                    <p className="text-white font-medium">{PERSONAL_INFO.email}</p>
                  </div>
                </a>
                
                <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800 hover:border-indigo-500 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-slate-400 text-xs uppercase font-bold tracking-widest">Phone</p>
                    <p className="text-white font-medium">{PERSONAL_INFO.phone}</p>
                  </div>
                </a>

                <a href={PERSONAL_INFO.telegramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800 hover:border-indigo-500 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <Send className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-slate-400 text-xs uppercase font-bold tracking-widest">Telegram</p>
                    <p className="text-white font-medium">@{PERSONAL_INFO.telegram}</p>
                  </div>
                </a>
              </div>

              <div className="flex gap-4">
                  <a href={PERSONAL_INFO.github} target="_blank" className="p-4 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors"><Github className="w-6 h-6" /></a>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" className="p-4 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors"><Linkedin className="w-6 h-6" /></a>
                  <button 
                    onClick={handleDownloadCV}
                    className="flex items-center gap-2 px-8 py-4 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-200 transition-colors"
                  >
                    Download CV <Download className="w-5 h-5" />
                  </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex justify-center items-center gap-2 mb-6">
                <ShieldCheck className="w-6 h-6 text-indigo-500" />
                <span className="text-lg font-bold text-white mono uppercase">Nesrellah Adem</span>
            </div>
            <p className="text-slate-500 text-sm">
                &copy; {new Date().getFullYear()} All Rights Reserved. Built with React & Tailwind.
            </p>
            <div className="mt-4 flex justify-center gap-4 text-xs text-slate-600 uppercase font-bold tracking-widest">
                <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="hover:text-indigo-400 cursor-pointer">About</a>
                <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="hover:text-indigo-400 cursor-pointer">Projects</a>
                <a href={PERSONAL_INFO.tryhackme} target="_blank" className="hover:text-indigo-400">TryHackMe</a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
