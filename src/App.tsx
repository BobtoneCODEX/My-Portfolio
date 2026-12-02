import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Smartphone, CloudUpload, Newspaper, Database, Layers3, ExternalLink } from "lucide-react";
import { useState } from "react";

const resumeUrl = new URL("../assets/bob.pdf", import.meta.url).href;

const projects = [
  {
    number: "01",
    name: "NewsFlow",
    type: "Mobile application",
    description: "A news-reading application built around fetching and presenting current headlines through an API.",
    stack: ["Flutter", "Dart", "Riverpod", "REST API"],
    icon: Newspaper,
    status: "Completed",
    href: "",
  },
  {
    number: "02",
    name: "Quote Cache",
    type: "API & caching project",
    description: "A quote application exploring API requests, response caching and request timeouts.",
    stack: ["Flutter", "Dart", "REST API", "Caching"],
    icon: Database,
    status: "Completed",
    href: "https://github.com/BobtoneCODEX/quote-cachetimeout",
  },
  {
    number: "03",
    name: "SnapCloud",
    type: "Cloud image upload",
    description: "A Flutter application that selects an image and uploads it to Cloudinary.",
    stack: ["Flutter", "Dart", "Cloudinary", "Image Picker"],
    icon: CloudUpload,
    status: "Completed",
    href: "",
  },
];

const skillGroups = [
  { title: "Languages", skills: ["Dart", "Java — basics"] },
  { title: "Mobile development", skills: ["Flutter", "Provider", "Riverpod — basics"] },
  { title: "Backend & services", skills: ["REST API integration", "Firebase — basics", "Cloudinary"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code", "Android Studio", "Figma"] },
];

function AdminNotice() {
  return (
    <main className="admin-notice">
      <a className="wordmark" href="/">EB<span>.</span></a>
      <div className="admin-panel">
        <span className="eyebrow">CONTENT MANAGEMENT</span>
        <h1>Admin access is being set up.</h1>
        <p>The private dashboard will be available after Supabase authentication and database security are configured. There is no public administrator registration.</p>
        <a className="button button-light" href="/">Back to portfolio <ArrowUpRight size={16} /></a>
      </div>
    </main>
  );
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Eziwho Bobmanuel home">EB<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {[["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]].map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cv" href={resumeUrl} target="_blank" rel="noreferrer">View CV <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <div className="availability"><span className="availability-dot" /> OPEN TO LEARNING & OPPORTUNITIES</div>
            <p className="hero-kicker">SOFTWARE ENGINEER · FLUTTER DEVELOPER</p>
            <h1>Eziwho<br /><span>Bobmanuel.</span></h1>
            <div className="hero-bottom">
              <p className="hero-intro">I build mobile experiences with Flutter, connect applications to services, and enjoy turning practical ideas into useful software.</p>
              <div className="hero-actions">
                <a className="button button-light" href="#projects">Explore projects <ArrowUpRight size={16} /></a>
                <a className="button button-outline" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
              </div>
            </div>
          </div>
          <div className="hero-index"><span>PORTFOLIO</span><span>2026 — PRESENT</span></div>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading"><span className="eyebrow">01 / ABOUT</span><h2>Building with<br /><span>curiosity and intent.</span></h2></div>
          <div className="about-copy">
            <p className="lead">I’m a developer focused on building mobile applications with Flutter.</p>
            <p>I enjoy learning how applications work beyond the interface — from connecting APIs and handling data to making features reliable and useful. I’m continuously improving my engineering skills through practical projects.</p>
            <p className="muted">Currently focused on Flutter, API integration, application architecture and becoming a stronger software engineer.</p>
            <a className="text-link" href="#contact">Let’s connect <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading"><span className="eyebrow">02 / TOOLKIT</span><h2>Tools I work<br /><span>and learn with.</span></h2></div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-topline"><span className="eyebrow">03 / SELECTED WORK</span><span className="muted small">A selection of things I’ve built</span></div>
          <div className="projects-heading"><h2>Projects<span>.</span></h2><p>Practical work, experiments and lessons<br />from building software.</p></div>
          <div className="project-list">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className="project-row" key={project.number}>
                  <span className="project-number">{project.number}</span>
                  <div className="project-mark"><Icon size={26} strokeWidth={1.4} /></div>
                  <div className="project-main">
                    <div className="project-meta"><span>{project.type}</span><span className="project-status">{project.status}</span></div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                  </div>
                  {project.href ? <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}><ArrowUpRight /></a> : <span className="project-link muted" aria-label="Repository link not added yet"><ExternalLink /></span>}
                </article>
              );
            })}
          </div>
        </section>

        <section className="section-wrap focus-section">
          <div className="focus-icon"><Code2 size={22} /></div>
          <div><span className="eyebrow">CURRENT DIRECTION</span><h2>Learning deeply.<br /><span>Building consistently.</span></h2></div>
          <p>My current focus is strengthening my foundations in software engineering and shipping thoughtful mobile applications.</p>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <span className="eyebrow">04 / CONTACT</span>
          <div className="contact-layout">
            <h2>Have an idea?<br /><span>Let’s talk.</span></h2>
            <div className="contact-details">
              <p>I’m open to meaningful conversations, collaboration and opportunities to grow as a developer.</p>
              <a className="button button-light" href="mailto:bobtonecodex@gmail.com">Send me an email <ArrowUpRight size={16} /></a>
              <div className="social-links">
                <a href="https://github.com/BobtoneCODEX" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
                <a href="https://www.linkedin.com/in/eziwho" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
                <a href="https://x.com/BEziwho58059" target="_blank" rel="noreferrer"><Mail size={17} /> X</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home">EB<span>.</span></a>
        <p>Designed and built with intention.</p>
        <span>© {new Date().getFullYear()} Eziwho Bobmanuel</span>
      </footer>
    </>
  );
}

export default function App() {
  return window.location.pathname.startsWith("/admin") ? <AdminNotice /> : <Portfolio />;
}
