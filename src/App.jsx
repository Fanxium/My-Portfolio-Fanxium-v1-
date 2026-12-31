
import React, { useEffect, useState } from "react";
import img5 from "./assets/img5.png"
import img2 from "./assets/img2.png"
import img6 from "./assets/img6.png"
import img7 from "./assets/img7.png"
import img8 from "./assets/img8.png"
import img9 from "./assets/img9.png"
import img10 from "./assets/img10.png"
import img12 from "./assets/img12.png"
import img13 from "./assets/img13.png"

const WHATSAPP_NUMBER = "2348151378045";

const socialLinks = [
  { name: "LinkedIn", label: "in", url: "https://www.linkedin.com/in/oyekanmi-fame-ayomide-255490410" },
  { name: "GitHub", label: "GH", url: "https://github.com/Fanxium" },
  { name: "Instagram", label: "IG", url: "https://instagram.com/fanxium.dev" },
  { name: "Facebook", label: "FB", url: "https://facebook.com/fanxium.dev" },
  { name: "X", label: "X", url: "https://x.com/FanXium" },
  { name: "TikTok", label: "TT", url: "https://tiktok.com/@fanxium" },
];

const skills = [
  { name: "HTML", category: "Frontend", icon: "🌐" },
  { name: "CSS", category: "Frontend", icon: "🎨" },
  { name: "JavaScript", category: "Programming", icon: "JS" },
  { name: "React", category: "Framework", icon: "⚛" },
  { name: "Tailwind CSS", category: "Styling", icon: "🌊" },
  { name: "Git", category: "Version Control", icon: "⌘" },
  { name: "GitHub", category: "Development Tools", icon: "◉" },
  { name: "VS Code", category: "Development Tools", icon: "💻" },
  { name: "Vercel", category: "Deployment", icon: "▲" },
  { name: "Netlify", category: "Deployment", icon: "◆" },
];

const projects = [
  {
    number: "01",
    name: "OneBOUESTI",
    category: "Education & Community",
    description:
      "A university-focused digital platform designed to bring campus information, academic resources and community interaction together.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    icon: <img src={img8} alt="" />,
    status: "In Development",
    link: "",
    github: "",
  },
  {
    number: "02",
    name: "Notes App",
    category: "Productivity",
    description:
      "A productivity application designed to make creating, organizing and managing personal notes easier.",
    tech: ["React", "JavaScript", "CSS"],
    icon: <img src={img7} alt="" />,
    status: "Completed",
    link: "https://fanxium-note-app.vercel.app",
    github: "",
  },
  {
    number: "03",
    name: "Weather Forecast",
    category: "Weather & API",
    description:
      "A weather application that presents weather conditions and forecasts through an intuitive interface.",
    tech: ["React", "JavaScript", "API"],
    icon: <img src={img6} alt="" />,
    status: "Completed",
    link: "https://weather-forecast-by-fame.netlify.app",
    github: "",
  },
  {
    number: "04",
    name: "News Hub",
    category: "News & API",
    description:
      "A News Hub that presents national news, international news, sports, tech & student opportunity",
    tech: ["React", "JavaScript", "API"],
    icon: <img src={img9} alt="" />,
    status: "In Development",
    link: "https://fanxium-news-blog.netlify.app/",
    github: "",
  },
];
const devs = [
  {
    number: "01",
    name: "All Writes ",
    category: "Writings and Publications",
    description:
      "A mini company that focuses on writing and publishing texts, stories, poems and blogs.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    icon: <img src={img10} alt="" />,
    status: "completed",
    link: "https://all-writes-company.base44.app",
    github: "",
  },
  {
    number: "02",
    name: "JumKay Store",
    category: "clothes, footwears,and student essentials",
    description:
      "JumKay is a fashion offering affordable clothing, footwear, accessories, and essential student lifestyle products.",
    tech: ["React", "JavaScript", "CSS"],
    icon: <img src={img12} alt="" />,
    status: "Completed",
    link: "https://jumkay-store.base44.app",
    github: "",
  },
  {
    number: "03",
    name: "OneBOUESTI AI Demo",
    category: "Education & Community",
    description:
      "A university-focused digital platform designed to bring campus information, academic resources and community interaction together.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    icon: <img src={img8} alt="" />,
    status: "Completed",
    link: "https://onebouesti.base44.app",
    github: "",
  },
  {
    number: "04",
    name: "X Quest",
    category: "Academics, Community & AI",
    description:
      "Generate personalized practice questions, take mock exams, and get instant AI-powered feedback — all in one place.",
    tech: ["React", "JavaScript", "API"],
    icon: <img src={img13} alt="" />,
    status: "Completed",
    link: "https://x-quest.base44.app/",
    github: "",
  },
];

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Web Development",
    description:
      "Building responsive, functional and modern websites and web applications that transform ideas into digital experiences.",
  },
  {
    number: "02",
    icon: "✦",
    title: "Website Revamping",
    description:
      "Improving existing websites through better design, structure, responsiveness and functionality.",
  },
  {
    number: "03",
    icon: "◈",
    title: "Career Development Consultation",
    description:
      "Helping aspiring developers navigate their learning journey and build a foundation for a career in technology.",
  },
  {
    number: "04",
    icon: "⌬",
    title: "Digital Solutions",
    description:
      "Helping individuals and businesses transform ideas and challenges into practical digital solutions.",
  },
  {
    number: "05",
    icon: "✦",
    title: "Tutoring",
    description:
      "Teaching and Helping individuals study and understand academics and tech",
  },
  {
    number: "06",
    icon: "⌘",
    title: "Creating and Strategizing",
    description:
      "Creating and strategizing ways to help business grow and solve all possible problems.",
  },
];

function Fireflies() {
  return (
    <div className="firefly-layer" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          className="firefly"
          key={i}
          style={{
            "--x": `${(i * 47 + 9) % 100}%`,
            "--y": `${(i * 37 + 13) % 100}%`,
            "--delay": `${(i % 8) * -1.7}s`,
            "--duration": `${9 + (i % 7) * 2}s`,
            "--size": `${2 + (i % 3)}px`,
          }}
        />
      ))}
    </div>
  );
}

function Navbar({ dark, setDark }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Services", "#services"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <span className="brand-symbol"><img src={img5} alt="" /></span>
        <span>
          Fanxium<span className="brand-dot">.</span>
        </span>
      </a>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        {links.map(([name, href]) => (
          <a
            href={href}
            key={name}
            onClick={() => setMenuOpen(false)}
          >
            {name}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          onClick={() => setDark(!dark)}
          aria-label="Toggle theme"
          title="Change theme"
        >
          {dark ? "☀" : "☾"}
        </button>

        <a href="#contact" className="nav-contact">
          Let's Talk ↗
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">
        <span>{number}</span> / {label}
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section-container">
      <div className="hero-content reveal">
        <div className="availability">
          <span className="availability-dot" />
          Open to new projects
        </div>

        <p className="hero-greeting">HELLO, I'M</p>

        <h1>
          Famous
          <br />
          <span>Olukayode.</span>
        </h1>

        <h2 className="hero-subtitle">
          Modifying the Globe through{" "}
          <span>Web technologies.</span>
        </h2>

        <p className="hero-description">
          I'm a Web Developer, Creator and Academic Strategist
          passionate about technology, creativity and transforming
          ideas into practical digital experiences.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View My Projects <span>↗</span>
          </a>

          <a className="button button-outline" href="#contact">
            Let's Connect <span>↗</span>
          </a>
        </div>

        <div className="hero-social">
          <span>FIND ME</span>
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              title={social.name}
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <div className="hero-visual reveal">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />

        <div className="hero-monogram">
          <img src={img2} alt="" width= "" height= "400px" /><span></span>
        </div>

        <div className="floating-tag tag-one">
          <span>⚛</span> React Developer
        </div>

        <div className="floating-tag tag-two">
          <span>✦</span> Creative Thinker
        </div>

        <div className="visual-caption">
          <span>01 / 03</span>
          <span>DEVELOPER · FOUNDER · STRATEGIST · CONSULTANT · TUTOR</span>
        </div>
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
        <span>01 — 06</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-container section">
      <SectionHeading
        number="01"
        label="INTRODUCTION"
        title="A developer who thinks in systems and builds with care."
        description="Technology, creativity and purposeful problem-solving come together in everything I do."
      />

      <div className="about-grid">
        <div className="about-main reveal">
          <span className="about-mark"><div><img src={img5} alt=""/></div></span>

          <h3>
            Beyond writing code,
            <span> I build possibilities.</span>
          </h3>

          <p>
            I'm Famous Olukayode, professionally known as Fanxium.
            My interests span web development, digital innovation,
            creative thinking and academic/business strategy.
          </p>

          <p>
            I enjoy exploring how technology can transform ideas
            into useful experiences. My approach combines curiosity,
            continuous learning and attention to detail.
          </p>

          <p className="signature">Fanxium </p>
        </div>

        <div className="about-cards">
          {[
            [
              "01",
              "Founder",
              "Founder, Fan X Group: A Group that deals with Digital Solutions from web development to brand building, Tech Academy and literary Arts.",
              "Founder, OneBOUESTI: A centralized digital application designed excluisvely for BOUESTI students.",
              "Founder, The Thinking Space: A Space to Learn, share thoughts and Experiences about Knowledge, Life, Science, Religion and Technology.",
              "Founder, GGSG: A Study Group that aims to increase students academic performances through thorough learning, assessments and the use of published Academic Materials of GGSG.",
            ],
            [
              "02",
              "Software Developer",
              "Building responsive interfaces and web applications with modern frontend technologies.",
              "",
            ],
            [
              "03",
              "Academic Strategist",
              "Thinking about learning, structure and how technology can support academic communities.",
              "",
            ],
            [
              "04",
              "Fun Facts About Me",
              "Who I Am: Oyekanmi Fame Ayomide is my Actual name while Famous Olukayode is Professional Identity.",
              "Personality: I have simple and logical personalities",
              "My Hobbies: Identifying Problems, Solving Problems, Coding, Research, Strategizing, Deep & Critical Thinking, Public Speaking, Teaching & Writing(Stories & Songs) ",
              "My Secret: I'm a Kdrama & Cdrama fan, who had over 10+years of drama experience, and can speak the languages fluently. Feel Free to Reach out for Collabs. ",
            ],
          ].map(([number, title, description, description2, description3,description4 ]) => (
            <article className="about-card reveal" key={number}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <p>{description2}</p>
                <p>{description3}</p>
                <p>{description4}</p>
              </div>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-container section">
      <SectionHeading
        number="02"
        label="EXPERTISE"
        title="Tools I use to turn ideas into reality."
        description="A growing collection of technologies and tools in my development journey."
      />

      <div className="skills-grid">
        {skills.map((skill, i) => (
          <div className="skill-card reveal" key={skill.name}>
            <span className="skill-icon">{skill.icon}</span>

            <div>
              <h3>{skill.name}</h3>
              <p>{skill.category}</p>
            </div>

            <span className="skill-number">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-container section">
      <SectionHeading
        number="03"
        label="SELECTED WORK"
        title="What Famous is Cooking."
        description="Ideas in motion. Projects that reflect my interest in useful, accessible and purposeful digital experiences."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card reveal" key={project.number}>
            <div className="project-art">
              <span className="project-icon">{project.icon}</span>
              <span className="project-number">{project.number}</span>
              <span className="project-orbit" />
              <span className="project-orbit second" />

              <span className="project-status">
                <i />
                {project.status}
              </span>
            </div>

            <div className="project-details">
              <span className="eyebrow">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>PROJECT {project.number}</span>

                {project.link || project.github ? (
                  <div className="project-links">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        Live Demo ↗
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                ) : (
                  <span>Coming Soon</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Devs() {
  return (
    <section id="projects" className="section-container section">
      <SectionHeading
        label="AI Assisted Develpoment"
         />

      <div className="projects-grid">
        {devs.map((dev) => (
          <article className="project-card reveal" key={dev.number}>
            <div className="project-art">
              <span className="project-icon">{dev.icon}</span>
              <span className="project-number">{dev.number}</span>
              <span className="project-orbit" />
              <span className="project-orbit second" />

              <span className="project-status">
                <i />
                {dev.status}
              </span>
            </div>

            <div className="project-details">
              <span className="eyebrow">{dev.category}</span>
              <h3>{dev.name}</h3>
              <p>{dev.description}</p>

              <div className="tech-list">
                {dev.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>PROJECT {dev.number}</span>

                {dev.link || dev.github ? (
                  <div className="project-links">
                    {dev.link && (
                      <a href={dev.link} target="_blank" rel="noreferrer">
                        Live Demo ↗
                      </a>
                    )}
                    {dev.github && (
                      <a href={dev.github} target="_blank" rel="noreferrer">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                ) : (
                  <span>Coming Soon...</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


function Services() {
  return (
    <section id="services" className="section-container section">
      <SectionHeading
        number="04"
        label="WHAT I OFFER"
        title="How we can work together."
        description="Whether you need a site built from scratch, an existing one improved, or a conversation about your development journey."
      />

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card reveal" key={service.number}>
            <div className="service-top">
              <span>{service.number}</span>
              <span className="service-icon">{service.icon}</span>
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <a href="#contact">Discuss this service ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const whatsappMessage = `
Hello Famous!

My name is ${form.name}.

Email: ${form.email}

Subject: ${form.subject}

Message:
${form.message}

I found your portfolio website and would like to connect with you.
`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(whatsappMessage);

    window.location.assign(whatsappURL);
  }

  return (
    <section
      id="contact"
      className="section-container section contact-section"
    >
      <SectionHeading
        number="05"
        label="GET IN TOUCH"
        title="Have something worth building?"
        description="Tell me about your idea, the problem or the project you have in mind. Let's start a conversation."
      />

      <div className="contact-grid">
        <div className="contact-info reveal">
          <span className="eyebrow">LET'S CREATE SOMETHING</span>

          <h3>
            Good ideas
            <span> deserve to happen.</span>
          </h3>

          <p>
            For projects, collaborations, professional conversations
            or simply to connect.
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="email-link whatsapp-link"
          >
            <span>◉</span> Chat on WhatsApp ↗
          </a>

          <div className="contact-social">
            {socialLinks.map((social) => (
              <a
                href={social.url}
                key={social.name}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
            />
          </label>

          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Subject
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What would you like to discuss?"
              required
            />
          </label>

          <label>
            Your message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your idea..."
              rows="5"
              required
            />
          </label>

          <button
            className="button button-primary submit-button"
            type="submit"
          >
            Continue to WhatsApp <span>↗</span>
          </button>

          <small>
            Your message will be prepared in WhatsApp. You'll send it
            directly from your WhatsApp account.
          </small>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <a href="#home" className="brand footer-brand">
            <span className="brand-symbol"><img src={img5} alt="" /></span>
            <span>
              Fanxium<span className="brand-dot">.</span>
            </span>
          </a>

          <p>Modifying the Globe through Web technologies.</p>
          <p className="footer-signature">All Is Well ❤️</p>
        </div>

        <div className="footer-nav">
          <h4>EXPLORE</h4>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-nav">
          <h4>CONNECT</h4>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a href="https://github.com/FanXium" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://facebook.com/fanxium.dev" target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href="https://x.com/FanXium" target="_blank" rel="noreferrer">
            X / Twitter
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Famous Olukayode. All rights reserved.
        </span>

        <span>DESIGNED WITH LOVE FROM OYEKANMI FAME AYOMIDE.</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("fanxium-theme");

    if (saved) return saved === "dark";

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    localStorage.setItem("fanxium-theme", dark ? "dark" : "light");
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`app ${dark ? "dark" : "light"}`}>
      {dark && <Fireflies />}

      <Navbar dark={dark} setDark={setDark} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Devs />
        <Services />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
