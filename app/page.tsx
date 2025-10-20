import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <Image
          src="/profile.jpg"
          alt="Profile picture"
          width={150}
          height={150}
          className="profile-img"
        />
        <h1>Hi, I'm <span className="highlight">Kyeth Fernando</span> 👋</h1>
        <p className="subtitle">Web Developer | Tech Enthusiast | Designer</p>
      </section>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I’m a web developer passionate about building modern, responsive, and
          user-friendly websites using Next.js, React, and Node.js. I love
          turning creative ideas into digital experiences.
        </p>
      </section>

      <section className="projects">
        <h2>My Projects</h2>
        <div className="project-list">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>A personal website built with Next.js and Bootstrap.</p>
          </div>
          <div className="project-card">
            <h3>Weather App</h3>
            <p>Displays weather info using OpenWeather API.</p>
          </div>
          <div className="project-card">
            <h3>Task Manager</h3>
            <p>Simple CRUD app built with React and Firebase.</p>
          </div>
        </div>
      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p>Let's connect! Reach me at:</p>
        <a href="mailto:kyethfernando@email.com" className="contact-btn">
          📧 kyethfernando@email.com
        </a>
        <a href="https://github.com/Borkedcode" className="contact-btn">
          📧 https://github.com/Borkedcode
        </a>
      </section>

      <footer>© 2025 Kyeth Fernando. All rights reserved.</footer>
    </main>
  );
}
