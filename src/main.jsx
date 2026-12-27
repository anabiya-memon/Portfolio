import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Menu, X, Sparkles, Code2, Database,
  BrainCircuit, Layers3, Github, Mail, MapPin, Phone, ExternalLink,
  Monitor, Terminal, Palette, BarChart3, ChevronDown
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    n: "01", name: "Wonder Lux", type: "TRAVEL · WEBSITE",
    desc: "A luxury travel agency website designed to inspire discovery through an elegant, premium digital experience.",
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Stripe"],
    theme: "wonder", visual: "WONDER", sub: "LUXURY TRAVEL, REIMAGINED",
    link: "https://wonder-lux-website-beta.vercel.app/", live: true
  },
  {
    n: "02", name: "CartNest", type: "COMMERCE · WEB APP",
    desc: "A modern e-commerce experience featuring product discovery, a shopping cart, and a streamlined checkout journey.",
    stack: ["React", "TypeScript", "Express.js", "PostgreSQL"],
    theme: "cart", visual: "cartnest®", sub: "Good finds. Great feeling.",
    link: "https://cartnest-theta.vercel.app/", live: true
  },
  {
    n: "03", name: "MeetLingo", type: "LANGUAGE · LEARNING PLATFORM",
    desc: "A language-learning experience designed to help people connect, practise communication, and build confidence across languages.",
    stack: ["React", "JavaScript", "Web App"],
    theme: "lingo", visual: "MEETLINGO", sub: "MEET · SPEAK · CONNECT",
    link: "https://meet-lingo-7gf3vfo8f-anabia-memons-projects.vercel.app/", live: true
  }
];

const skillGroups = [
  { icon: Code2, title: "Frontend", desc: "Responsive, accessible, engaging user interfaces.", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { icon: Terminal, title: "Backend & APIs", desc: "Application logic and reliable service integration.", items: ["Node.js", "Express.js", "REST APIs", "JWT", "OAuth"] },
  { icon: Database, title: "Databases", desc: "Structured data and application persistence.", items: ["PostgreSQL", "Supabase", "MySQL", "MongoDB", "SQL"] },
  { icon: BrainCircuit, title: "AI & Productivity", desc: "AI-assisted research, prototyping, and development.", items: ["Claude", "ChatGPT", "GitHub Copilot", "Prompt Engineering"] },
  { icon: Palette, title: "Tools & Design", desc: "Planning, designing, versioning, and shipping.", items: ["Git", "GitHub", "Vercel", "Figma", "SEO Basics"] },
  { icon: BarChart3, title: "Additional Skills", desc: "Exploring data, automation, and digital creativity.", items: ["Python", "Power BI", "Data Cleaning", "Microsoft Office", "Scratch"] }
];

function Reveal({ children, delay = 0, className = "" }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function Logo() {
  return <a href="#home" className="brand"><img src="/logo.svg" alt="Anabiya logo" /><span>ANABIYA<span className="accent">.</span></span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
  return <header className="header">
    <Logo />
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    <nav className={open ? "nav nav-open" : "nav"}>
      {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
    </nav>
  </header>;
}

function Hero() {
  return <section id="home" className="hero section-wrap">
    <div className="hero-grid-bg" />
    <div className="hero-copy">
      <motion.div className="eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}><span className="pulse-dot" /> AVAILABLE FOR CREATIVE PROJECTS</motion.div>
      <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}>HELLO, I'M ANABIYA</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32, duration: .8 }}>I build digital<br /><span className="gradient-text">experiences</span><br />that matter<span className="star">✳</span></motion.h1>
      <motion.p className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>Full Stack Developer <b>·</b> AI Engineer</motion.p>
      <motion.p className="hero-desc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }}>I turn ideas into modern, responsive websites and web applications — blending thoughtful design, reliable development, and the power of AI.</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75 }}>
        <a className="btn btn-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
        <a className="btn btn-outline" href="#contact">Get in touch</a>
      </motion.div>
      <div className="hero-meta"><span>KARACHI, PAKISTAN</span><i /> <span>BUILDING FOR THE WEB</span></div>
    </div>
    <motion.div className="hero-art" initial={{ opacity: 0, scale: .88, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 1.5 }} transition={{ duration: 1, delay: .35 }}>
      <div className="orbit orbit-a" /><div className="orbit orbit-b" />
      <div className="code-card">
        <div className="code-top"><span>CREATIVE DEVELOPER</span><span className="pulse-dot" /></div>
        <div className="editor">
          <div className="editor-bar"><i /><i /><i /><span>anabiya.dev</span></div>
          <div className="code-body">
            <p><em>const</em> <b>developer</b> = {"{"}</p>
            <p className="indent"><strong>name</strong>: <mark>'Anabiya'</mark>,</p>
            <p className="indent"><strong>focus</strong>: <mark>'Full Stack'</mark>,</p>
            <p className="indent"><strong>mindset</strong>: <mark>'Always learning'</mark>,</p>
            <p className="indent"><strong>poweredByAI</strong>: <small>true</small></p>
            <p>{"};"}</p>
            <p className="comment">// turning ideas into reality ✦</p>
          </div>
        </div>
        <div className="code-footer">DESIGN <b>+</b> CODE <b>+</b> IMPACT</div>
      </div>
      <div className="float-chip chip-one"><span>⚛</span> React</div>
      <div className="float-chip chip-two"><Sparkles size={14} /> AI-powered</div>
      <p className="art-caption">CREATIVITY MEETS TECHNOLOGY ✳</p>
    </motion.div>
    <a href="#about" className="scroll-hint"><span /> SCROLL TO DISCOVER <ChevronDown size={13} /></a>
  </section>;
}

function SectionTitle({ label, title, second }) {
  return <Reveal className="section-title"><p className="section-label">{label}</p><h2>{title}<br /><span>{second}</span></h2></Reveal>;
}

function About() {
  return <section id="about" className="section-pad about-section">
    <SectionTitle label="01 / ABOUT ME" title="Curious mind." second="Builder's mindset." />
    <div className="about-grid">
      <Reveal className="monogram-card"><div className="monogram">A</div><span>DESIGN · DEVELOP · EVOLVE</span></Reveal>
      <Reveal delay={.12} className="about-text">
        <h3>I’m a developer who loves creating useful, beautiful, and intuitive digital experiences.</h3>
        <p>My work brings together frontend craftsmanship, backend logic, and database fundamentals. I use AI tools to support research, prototyping, debugging, and development — while keeping quality, usability, and clean code at the center.</p>
        <p>From the first idea to the final responsive interface, I enjoy solving problems and continuously learning better ways to build for the web.</p>
        <div className="facts"><div><b>03</b><span>FEATURED PROJECTS</span></div><div><b>Full Stack</b><span>DEVELOPMENT FOCUS</span></div><div><b>AI + Web</b><span>CREATIVE TOOLKIT</span></div></div>
      </Reveal>
    </div>
  </section>;
}

function Skills() {
  return <section id="skills" className="section-pad skills-section">
    <SectionTitle label="02 / MY TOOLKIT" title="Skills that bring" second="ideas to life." />
    <div className="skills-grid">{skillGroups.map(({ icon: Icon, title, desc, items }, i) =>
      <Reveal key={title} delay={(i % 3) * .08} className="skill-card">
        <div className="skill-icon"><Icon size={20} /></div><h3>{title}</h3><p>{desc}</p>
        <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>
      </Reveal>
    )}</div>
  </section>;
}

function ProjectVisual({ project }) {
  return <div className={`project-visual ${project.theme}`}>
    {project.theme === "wonder" && <><div className="wonder-sun" /><div className="wonder-word">WONDER<br /><i>LUX</i></div><span className="wonder-stamp">TRAVEL<br />BEYOND</span></>}
    {project.theme === "lumina" && <div className="lumina-card"><span>lumina stay</span><div className="lumina-photo" /><b>Find your<br />place to stay.</b><small>Discover · Relax · Repeat</small></div>}
    {project.theme === "cart" && <div className="cart-card"><span>cartnest®</span><div className="cart-symbol">⌑</div><b>Good finds.<br />Great feeling.</b><div className="cart-lines"><i /><i /><i /></div></div>}
    {project.theme === "task" && <><div className="kanban">{[0,1,2].map((x)=><div key={x}>{Array.from({length:x===1?2:3}).map((_,i)=><i key={i}/>)}</div>)}</div><b className="task-words">TASK<br />ORBIT</b></>}
    {project.theme === "fit" && <><div className="fit-circle">FIT<br />PULSE</div><div className="fit-bars">{[15,24,35,22,30,18,37].map((h,i)=><i style={{height:h}} key={i}/>)}</div></>}
    {project.theme === "bloom" && <><div className="bloom-flower">✿</div><b className="bloom-name">bloomly<span>.</span><small>FLOWERS FOR EVERY MOMENT</small></b></>}
    {project.theme === "lingo" && <><div className="lingo-orbit"><span>あ</span><span>Hola</span><span>你好</span><span>Bonjour</span></div><div className="lingo-center"><b>meet</b><strong>lingo.</strong><small>MEET · SPEAK · CONNECT</small></div></>}
    <span className="visual-number">{project.n}</span>
  </div>;
}

function Projects() {
  return <section id="projects" className="section-pad projects-section">
    <div className="projects-heading"><SectionTitle label="03 / SELECTED WORK" title="Things I've" second="built." /><Reveal className="projects-intro"><p>A collection of web experiences, platforms, and concepts — each with a different challenge to solve.</p></Reveal></div>
    <div className="projects-grid">{projects.map((project, i) =>
      <Reveal key={project.name} delay={(i % 2) * .1} className={`project-card ${i === 0 ? "featured-project" : ""}`}>
        <ProjectVisual project={project} />
        <div className="project-info">
          <div className="project-overline"><span>{project.type}</span><span>{project.n} / 03</span></div>
          <h3>{project.name}</h3><p>{project.desc}</p>
          <div className="project-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
          {project.live && <a className="project-live" href={project.link} target="_blank" rel="noreferrer">View live project <ExternalLink size={13} /></a>}
        </div>
      </Reveal>
    )}</div>

  </section>;
}

function Experience() {
  return <section id="experience" className="section-pad experience-section">
    <SectionTitle label="04 / THE JOURNEY" title="Learning by" second="making things." />
    <Reveal className="timeline"><div className="timeline-track" /><div className="timeline-entry"><span className="timeline-dot" /><div className="timeline-date">2 YEARS · PRESENT</div><h3>Freelance Full Stack Developer</h3><p className="timeline-type">INDEPENDENT WORK</p><p>Designing and developing custom websites and web applications, from understanding requirements and shaping UI to frontend, backend, databases, testing, and deployment.</p><ul><li>Build responsive websites and web app experiences.</li><li>Work with modern development workflows and AI-assisted tools.</li><li>Focus on maintainable code, usability, performance, and SEO fundamentals.</li></ul></div></Reveal>
    <Reveal className="soft-skills">{["PROBLEM SOLVING", "TIME MANAGEMENT", "COMMUNICATION", "FAST LEARNING", "ATTENTION TO DETAIL"].map(x => <span key={x}>{x}</span>)}</Reveal>
  </section>;
}

function Contact() {
  return <section id="contact" className="section-pad contact-section">
    <div className="contact-halo" />
    <Reveal className="contact-copy"><p className="section-label">05 / HAVE A PROJECT IN MIND?</p><h2>Let's make<br /><span className="gradient-text">something great.</span></h2><p>Have an idea, a question, or an interesting opportunity? I'd be happy to hear from you.</p><a className="btn btn-primary" href="mailto:theanabiya2026@gmail.com">Start a conversation <ArrowUpRight size={16} /></a></Reveal>
    <Reveal delay={.15} className="contact-list">
      <div><span><Mail size={13}/> EMAIL</span><a href="mailto:theanabiya2026@gmail.com">theanabiya2026@gmail.com <ArrowUpRight size={13}/></a></div>
      <div><span><Phone size={13}/> PHONE</span><a href="tel:+923082517736">+92 308 2517736</a></div>
      <div><span><MapPin size={13}/> LOCATION</span><p>Karachi, Pakistan</p></div>
      <div><span><Github size={13}/> GITHUB</span><a href="https://github.com/anabiya-memon" target="_blank" rel="noreferrer">github.com/anabiya-memon <ArrowUpRight size={13}/></a></div>
    </Reveal>
  </section>;
}

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [year] = useState(new Date().getFullYear());
  useEffect(() => {
    const onMove = (e) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return <>
    <motion.div className="reading-progress" style={{ scaleX }} />
    <div className="ambient-glow" />
    <Header />
    <main><Hero /><About /><Skills /><Projects /><Experience /><Contact /></main>
    <footer><a href="#home" className="footer-logo">ANABIYA<span>.</span></a><p>Designed & built with curiosity. © {year} Anabiya</p><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);