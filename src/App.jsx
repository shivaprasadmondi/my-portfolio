import React, { lazy, Suspense, useState } from "react";
import "./App.css";

const Projects = lazy(() => import("./Projects"));

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Bootstrap",
    "Node.js",

    "Git & GitHub",
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">MyPortfolio.</h2>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#resume" onClick={closeMenu}>
            Resume
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>
      </nav>

      {/* HOME */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hello, I'm <span>Shivaprasad</span>
          </h1>

          <h3>Java Full Stack Developer</h3>

          <p>
            I create beautiful, responsive and user-friendly websites using
            modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>
            <a href="#contact" className="btn outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
            alt="Developer working on laptop"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <div>
            <h3>Who Am I?</h3>
            <p>
              I am a passionate web developer interested in creating modern and
              responsive websites. I have knowledge of HTML, CSS, JavaScript and
              React. I enjoy learning new technologies and building real-world
              projects.
            </p>
          </div>

          <div className="about-card">
            <h3>My Goal</h3>
            <p>
              To become a professional full-stack developer and create
              innovative web applications.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects-section">
        <h2 className="section-title">My Projects</h2>

        <Suspense fallback={<p>Loading projects...</p>}>
          <Projects />
        </Suspense>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2 className="section-title">My Skills</h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* RESUME */}
      <section id="resume" className="section resume-section">
        <h2 className="section-title">My Resume</h2>

        <p>
          Interested in knowing more about my education, skills and experience?
        </p>

        <a href="/SHIVAPRASAD (RESUME).pdf" download className="btn">
          Download Resume ↓
        </a>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2 className="section-title">Contact Me</h2>

        <form
          className="contact-form"
          action="https://formsubmit.co/your-email@example.com"
          method="POST"
        >
          <input type="text" name="name" placeholder="Your Name" required />

          <input type="email" name="email" placeholder="Your Email" required />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          />

          <button type="submit" className="btn">
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer>
        <h3>MyPortfolio.</h3>
        <p>© 2026 My Portfolio. All Rights Reserved.</p>
        <p>Designed with React and CSS 💙</p>
      </footer>
    </div>
  );
}

export default App;
