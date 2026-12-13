import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, BrainCircuit, Code2, Cpu, Menu, Network, ShieldCheck,
  Sparkles, Workflow, GraduationCap, Store, ScanFace, Mail, Globe2
} from "lucide-react";
import "./styles.css";

const services = [
  { icon: BrainCircuit, title: "Artificial Intelligence", text: "Practical AI assistants, conversational experiences and intelligent applications." },
  { icon: Network, title: "Machine Learning", text: "Prediction, recommendation and classification systems built around real business data." },
  { icon: Cpu, title: "Deep Learning & Vision", text: "Image analysis, computer vision and neural-network-powered solutions." },
  { icon: Code2, title: "Software Development", text: "Modern web, desktop and business applications designed around your workflow." },
  { icon: Workflow, title: "AI Automation", text: "Reduce repetitive work and connect business processes with smart automation." },
  { icon: ShieldCheck, title: "Data-driven Solutions", text: "Turn operational data into useful insights, reports and better decisions." }
];

const products = [
  { icon: Store, name: "DineTech", type: "Restaurant management", text: "A restaurant operations platform concept for sales, purchases, expenses and reporting.", status: "In development" },
  { icon: GraduationCap, name: "AI Virtual Teacher", type: "AI-powered learning", text: "An interactive learning assistant concept designed to make learning more accessible.", status: "In development" },
  { icon: ScanFace, name: "Smart Attendance", type: "Attendance management", text: "An attendance management concept exploring computer vision and streamlined records.", status: "In development" }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Nexora Intelligence home">
          <span className="brand-mark"><span>N</span></span>
          <span className="brand-name">NEXORA <b>INTELLIGENCE</b></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu /></button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["Home", "About", "Services", "Products", "Contact"].map((item) =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> BUILDING WITH INTELLIGENCE</div>
            <h1>Ideas into <span>intelligent</span><br />solutions.</h1>
            <p className="hero-text">We explore and build practical AI, machine learning and software solutions that help people and businesses move forward.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">Explore what we do <ArrowUpRight size={18} /></a>
              <a className="button button-ghost" href="#about">Discover Nexora</a>
            </div>
            <div className="hero-note"><Sparkles size={15} /> Innovating Intelligence. Building Tomorrow.</div>
          </div>
          <div className="hero-visual" aria-label="Abstract digital intelligence illustration">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="core"><BrainCircuit size={82} strokeWidth={1.15} /></div>
            <div className="node node-a"><Cpu size={21} /></div>
            <div className="node node-b"><Network size={21} /></div>
            <div className="node node-c"><Code2 size={21} /></div>
            <div className="visual-caption"><span>INTELLIGENCE ENGINE</span><small>Connecting ideas, data & technology</small></div>
          </div>
        </section>

        <section className="trust-strip">
          <span>OUR FOCUS</span><i /> AI & MACHINE LEARNING <i /> SOFTWARE ENGINEERING <i /> BUSINESS AUTOMATION
        </section>

        <section className="section about-section" id="about">
          <div className="section-label">01 / ABOUT US</div>
          <div className="about-grid">
            <h2>Technology should solve <span>real problems.</span></h2>
            <div>
              <p className="lead">Nexora Intelligence is an emerging technology venture focused on creating useful software and intelligent digital products.</p>
              <p>Our approach is simple: understand the problem, choose the right technology and build solutions that are reliable, accessible and ready to grow.</p>
              <div className="values">
                <div><b>01</b><span>Useful innovation</span></div>
                <div><b>02</b><span>Responsible development</span></div>
                <div><b>03</b><span>Continuous learning</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading">
            <div><div className="section-label">02 / WHAT WE DO</div><h2>Capabilities for a <span>smarter future.</span></h2></div>
            <p>From intelligent models to complete applications, we aim to make emerging technology useful in everyday work.</p>
          </div>
          <div className="service-grid">
            {services.map(({icon: Icon, title, text}, i) => <article className="service-card" key={title}>
              <div className="card-top"><span className="icon-box"><Icon size={23} /></span><span className="card-number">0{i+1}</span></div>
              <h3>{title}</h3><p>{text}</p><div className="card-line" />
            </article>)}
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="section-heading">
            <div><div className="section-label">03 / OUR PRODUCTS</div><h2>Ideas taking <span>shape.</span></h2></div>
            <p>Our early product concepts focus on practical challenges in education, hospitality and workplace operations.</p>
          </div>
          <div className="product-grid">
            {products.map(({icon: Icon, name, type, text, status}) => <article className="product-card" key={name}>
              <div className="product-icon"><Icon size={27} /></div>
              <div className="product-type">{type}</div><h3>{name}</h3><p>{text}</p>
              <div className="product-footer"><span className="status-dot" />{status}<span className="arrow"><ArrowUpRight size={18}/></span></div>
            </article>)}
          </div>
          <p className="disclaimer">Product names and descriptions are preliminary. Availability and features may change during development.</p>
        </section>

        <section className="tech-band">
          <div className="section-label">OUR TOOLKIT</div>
          <h2>Built with the right <span>technology.</span></h2>
          <div className="tech-list"><span>PYTHON</span><span>REACT</span><span>FASTAPI</span><span>SCIKIT-LEARN</span><span>PYTORCH</span><span>OPENCV</span><span>SQL</span></div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <div>
              <div className="section-label">04 / GET IN TOUCH</div>
              <h2>Have a challenge?<br /><span>Let's explore it.</span></h2>
              <p>Tell us what you are looking to build. We welcome project enquiries, collaborations and conversations about applied AI.</p>
            </div>
            <a className="button button-primary" href="mailto:hello@nexora.example?subject=Project%20enquiry">Start a conversation <ArrowUpRight size={18} /></a>
          </div>
          <p className="email-note"><Mail size={15}/> Replace the sample email address in the website code with your official business email before publishing.</p>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark"><span>N</span></span><span className="brand-name">NEXORA <b>INTELLIGENCE</b></span></a>
        <span>Innovating Intelligence. Building Tomorrow.</span>
        <span className="copyright">© {new Date().getFullYear()} Nexora Intelligence. All rights reserved.</span>
      </footer>
      <div className="legal-note">Nexora Intelligence is a proposed brand identity; this website template does not imply company registration, trademark ownership or product availability.</div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
