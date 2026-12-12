import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Github, Linkedin,
  Mail, MapPin, Menu, X, Download, Layers3, Sparkles, ExternalLink,
  Braces, Smartphone, Globe, GraduationCap, Award, Users, Terminal
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    id: "01",
    title: "Campus Connect",
    category: "Web application",
    description: "A student-focused web project designed around bringing campus information and useful resources into one accessible experience.",
    stack: ["Web Development"],
    accent: "lavender",
    visual: "campus",
    demo: "",
    repo: ""
  },
  {
    id: "02",
    title: "OMDB Movie Search",
    category: "API integration",
    description: "A movie discovery experience that connects to the OMDB API to search titles and present useful movie information.",
    stack: ["React", "JavaScript", "REST API"],
    accent: "peach",
    visual: "movies",
    demo: "",
    repo: ""
  },
  {
    id: "03",
    title: "To-Do App",
    category: "Productivity application",
    description: "A task management app with create, read, update and delete functionality, with Local Storage to keep tasks available between sessions.",
    stack: ["TypeScript", "CRUD", "Local Storage"],
    accent: "mint",
    visual: "todo",
    demo: "",
    repo: ""
  },
  {
    id: "04",
    title: "React Weather App",
    category: "API integration",
    description: "A weather application that fetches live weather information and uses Context API for shared state and theme handling.",
    stack: ["React", "JavaScript", "Context API", "Weather API"],
    accent: "blue",
    visual: "weather",
    demo: "",
    repo: ""
  }
];

const skillGroups = [
  { title: "Frontend development", icon: Code2, items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Tailwind CSS", "Bootstrap"] },
  { title: "Programming", icon: Braces, items: ["Python", "Java"] },
  { title: "Tools & concepts", icon: Terminal, items: ["Git", "GitHub", "VS Code", "REST APIs", "CRUD", "Context API", "Local Storage", "Responsive UI"] }
];

function ProjectVisual({ type }) {
  if (type === "movies") return <div className="visual-movies"><div className="movie-search">⌕ <span>Search movies...</span></div><div className="poster-row"><i/><i/><i/></div><small>DISCOVER SOMETHING GREAT</small></div>;
  if (type === "todo") return <div className="visual-todo"><div className="todo-top">MY TASKS <span>•••</span></div><div className="todo-progress"><b/></div>{["Plan the week","Build a new feature","Review project"].map((x,i)=><div className="todo-line" key={x}><i className={i===0?"done":""}/>{x}</div>)}</div>;
  if (type === "weather") return <div className="visual-weather"><div className="weather-city">CHENNAI · TODAY</div><div className="weather-temp">29° <span>☀</span></div><div className="weather-bottom">Partly sunny <span>H 32°　L 26°</span></div></div>;
  return <div className="visual-campus"><div className="campus-nav"><b>campus<span>.</span></b><i/><i/><i/></div><div className="campus-hero">Your campus,<br/><em>connected.</em><div className="campus-pill">STUDENT SPACE ↗</div></div><div className="campus-blocks"><i/><i/><i/></div></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [scrolled, setScrolled] = useState(false);
  const filters = ["All", "React", "JavaScript", "TypeScript"];
  const filtered = projects.filter(p => activeFilter === "All" || p.stack.includes(activeFilter));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return <div className="app">
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="nav-wrap">
        <a className="logo" href="#home" onClick={closeMenu}>surya<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["About","about"],["Skills","skills"],["Projects","projects"],["Education","education"]].map(([label,id])=><a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15}/></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-left">
          <div className="availability"><span className="availability-dot"/> OPEN TO INTERNSHIP OPPORTUNITIES</div>
          <p className="hero-overline">Hi, I’m Surya Y</p>
          <h1>I build things<br/>for the <span>web.</span></h1>
          <p className="hero-summary">Computer Science Engineering student and aspiring full-stack developer. I turn ideas into responsive, user-focused applications with React, JavaScript and Python.</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-dark">Explore projects <ArrowUpRight size={17}/></a>
            <a href="mailto:suryabussinessinfo@gmail.com" className="btn btn-outline">Get in touch <Mail size={16}/></a>
          </div>
          <div className="hero-social-proof">
            <span><MapPin size={14}/> Chennai, India</span><i/> <span><GraduationCap size={15}/> B.E. CSE · 2028</span>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/>
          <div className="profile-card">
            <div className="profile-card-head"><span>DEVELOPER PROFILE</span><span className="card-live"><i/> ONLINE</span></div>
            <div className="avatar-mark">S<span>.</span></div>
            <div className="profile-name">Surya Y</div>
            <div className="profile-role">Aspiring Full Stack Developer</div>
            <div className="profile-divider"/>
            <div className="profile-detail"><span>FOCUS</span><b>Web development</b></div>
            <div className="profile-detail"><span>CURRENTLY</span><b>Building & learning</b></div>
            <div className="profile-detail"><span>EDUCATION</span><b>Computer Science</b></div>
            <div className="profile-stack"><span>React</span><span>JavaScript</span><span>Python</span><span>TypeScript</span></div>
          </div>
          <div className="floating-note note-top"><Sparkles size={15}/> Curious by nature</div>
          <div className="floating-note note-bottom"><Code2 size={15}/> Clean code. Useful products.</div>
          <div className="hero-deco">{"{ }"}</div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="trust-strip">
        <div className="trust-inner">
          <span>BUILDING WITH</span>
          <b>React.js</b><i/><b>JavaScript</b><i/><b>TypeScript</b><i/><b>Python</b><i/><b>REST APIs</b>
        </div>
      </section>

      <section className="section-wrap section-pad about-section" id="about">
        <div className="section-label reveal"><span>01</span> / ABOUT ME</div>
        <div className="about-layout">
          <div className="about-heading reveal"><h2>Developer in<br/>progress. <span>Always.</span></h2><div className="heading-underline"/></div>
          <div className="about-copy reveal">
            <p className="about-lead">I’m a Computer Science Engineering student at S.A. Engineering College, Chennai, with a strong interest in building practical and engaging web applications.</p>
            <p>I enjoy working across the frontend, connecting applications to APIs, and learning the fundamentals that make products reliable. Each project is an opportunity to turn concepts into something people can use.</p>
            <div className="about-facts">
              <div><strong>2028</strong><span>Expected graduation</span></div>
              <div><strong>4</strong><span>Featured projects</span></div>
              <div><strong>7.56</strong><span>CGPA / 10 · till semester 4</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section section-pad" id="skills">
        <div className="section-wrap">
          <div className="section-label reveal"><span>02</span> / TECHNICAL SKILLS</div>
          <div className="section-title-row reveal"><h2>My technical <span>toolkit.</span></h2><p>Tools and technologies I’ve explored through<br/>hands-on projects and academic learning.</p></div>
          <div className="skill-cards">
            {skillGroups.map((group, idx) => {
              const Icon = group.icon;
              return <article className="skill-card reveal" key={group.title} style={{"--delay": `${idx*100}ms`}}>
                <div className="skill-card-top"><div className="skill-icon"><Icon size={19}/></div><span>0{idx+1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-pills">{group.items.map(item=><span key={item}>{item}</span>)}</div>
              </article>;
            })}
          </div>
          <p className="skills-note"><Sparkles size={15}/> I focus on applying what I learn by building and improving real projects.</p>
        </div>
      </section>

      <section className="section-wrap section-pad projects-section" id="projects">
        <div className="section-label reveal"><span>03</span> / SELECTED PROJECTS</div>
        <div className="section-title-row reveal"><h2>Proof through <span>projects.</span></h2><p>A few things I’ve built while learning,<br/>experimenting and solving problems.</p></div>
        <div className="project-toolbar reveal">
          <p>FEATURED WORK <span>({String(filtered.length).padStart(2,"0")})</span></p>
          <div className="filters">{filters.map(f=><button key={f} className={activeFilter===f?"active":""} onClick={()=>setActiveFilter(f)}>{f}</button>)}</div>
        </div>
        <div className="projects-grid">
          {filtered.map((p, idx)=><article className={`project-card ${p.accent} reveal`} key={p.id} style={{"--delay": `${idx*80}ms`}}>
            <div className="project-visual"><ProjectVisual type={p.visual}/><span className="project-number">{p.id}</span></div>
            <div className="project-content">
              <div className="project-category">{p.category}</div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="project-stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
              <div className="project-links">
                {p.demo ? <a href={p.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14}/></a> : <span className="link-pending">Add live demo link</span>}
                {p.repo ? <a href={p.repo} target="_blank" rel="noreferrer">Source code <Github size={14}/></a> : <span className="link-pending">Add GitHub link</span>}
              </div>
            </div>
          </article>)}
        </div>
        <div className="project-footnote reveal"><span className="footnote-mark">↗</span><p>Each project represents a step in my learning journey. Explore the code and live versions as I continue adding them.</p></div>
      </section>

      <section className="journey-section section-pad" id="education">
        <div className="section-wrap">
          <div className="section-label reveal"><span>04</span> / EDUCATION & INVOLVEMENT</div>
          <div className="section-title-row reveal"><h2>The journey <span>so far.</span></h2><p>Learning, collaborating and building<br/>a strong foundation for what’s next.</p></div>
          <div className="journey-grid">
            <div className="education-card reveal">
              <div className="journey-icon"><GraduationCap size={20}/></div><span className="journey-date">2024 — 2028</span>
              <h3>B.E. Computer Science<br/>& Engineering</h3><p>S.A. Engineering College<br/>Chennai, Tamil Nadu</p>
              <div className="grade"><strong>7.56</strong><span>CGPA / 10<br/>Till 4th semester</span></div>
            </div>
            <div className="journey-right">
              <div className="journey-item reveal"><div className="journey-icon"><GraduationCap size={18}/></div><div><span className="journey-date">2024</span><h3>Higher Secondary Education</h3><p>MKM Higher Secondary School</p><b>80.5%</b></div></div>
              <div className="journey-item reveal"><div className="journey-icon"><Users size={18}/></div><div><span className="journey-date">1st & 2nd year</span><h3>App Club Member</h3><p>College club participation and peer learning.</p></div></div>
              <div className="journey-item reveal"><div className="journey-icon"><Award size={18}/></div><div><span className="journey-date">Workshop</span><h3>AR/VR Workshop</h3><p>Participated in an introductory AR/VR workshop.</p></div></div>
              <div className="journey-item reveal"><div className="journey-icon"><Layers3 size={18}/></div><div><span className="journey-date">Learning milestone</span><h3>AWS Cloud Computing Badge</h3><p>Cloud computing fundamentals and learning.</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="section-wrap contact-wrap">
          <div className="section-label reveal"><span>05</span> / LET’S CONNECT</div>
          <div className="contact-main reveal"><p className="contact-eyebrow">HAVE AN OPPORTUNITY OR AN IDEA?</p><h2>Let’s make<br/><span>something useful.</span></h2><p className="contact-desc">I’m looking forward to internship opportunities, collaborations and conversations with people who love building great products.</p><a className="btn btn-dark contact-cta" href="mailto:suryabussinessinfo@gmail.com">Start a conversation <ArrowUpRight size={17}/></a></div>
          <div className="contact-info reveal">
            <a href="mailto:suryabussinessinfo@gmail.com"><span><Mail size={17}/></span><div><small>EMAIL</small><b>suryabussinessinfo@gmail.com</b></div><ArrowUpRight size={16}/></a>
            <a href="tel:+917708307194"><span><Smartphone size={17}/></span><div><small>PHONE</small><b>+91 7708307194</b></div><ArrowUpRight size={16}/></a>
            <div><span><MapPin size={17}/></span><div><small>LOCATION</small><b>Chennai, Tamil Nadu, India</b></div></div>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="section-wrap footer-inner"><a className="logo" href="#home">surya<span>.</span></a><p>Designed & built with curiosity.</p><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Surya Y</small></div>
    </footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);