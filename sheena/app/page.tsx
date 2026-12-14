import ContactForm from "./ContactForm";
import Image from "next/image";
export default function Home() {
  return (
    <main>
      <nav>
        <a href="#home" className="logo">Welcome to Our Creative Space</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#team">Our Team</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <p className="eyebrow">Explore Our Ideas, Projects, and Team</p>
        <h1>THREE MINDS.<br />ONE VISION.</h1>
        <p>Creative Minds, Digital Solutions.</p>
        <a href="#projects" className="btn">View Our Projects</a>
      </section>

      <section id="about">
        <h2>About Us</h2>
        <p>
          We are a team of three passionate students who enjoy technology,
          programming, and creating meaningful digital experiences together.
        </p>
        <p>
          Working together, Growing Together.
        </p>
        <p>
          We are a group of three students with a shared interest in technology
          and web development. Each member brings different skills, ideas, and
          creativity to our projects.
        </p>
        <p>
          Through teamwork and collaboration, we aim to improve our abilities,
          solve problems, and create useful digital applications.
        </p>
      </section>

      <section id="skills">
        <h2>Our Skills</h2>
        <div className="cards">
          <div className="card">
            <h3>Web Development</h3>
            <p>HTML, CSS, JavaScript, React, Next.js</p>
          </div>
          <div className="card">
            <h3>Design</h3>
            <p>UI/UX, Figma, prototyping</p>
          </div>
          <div className="card">
            <h3>Collaboration</h3>
            <p>Git, GitHub, teamwork, project planning</p>
          </div>
        </div>
      </section>

      <section id="projects">
  <h2>Our Projects</h2>

  <div className="cards">
    <article className="card">
      <h3>
        A Smart Sleep Monitoring Application for Working Students of Holy
        Cross of Davao College
      </h3>
      <p>
        An application concept designed to help working students monitor
        their sleep habits and become more aware of their rest patterns.
      </p>
    </article>

    <article className="card">
      <h3>Student Schedule Planner</h3>
      <p>
        A sample project idea for helping students organize their class
        schedules, work shifts, and study time.
      </p>
    </article>

    <article className="card">
      <h3>Student Wellness Tracker</h3>
      <p>
        A sample project idea for helping students keep track of daily
        wellness habits and personal goals.
      </p>
    </article>
  </div>
</section>

<section id="team" className="team-section">
  <h2>Our Team</h2>

  <div className="team-list">
    <article className="team-member">
      <Image
        src="/team/member1.jpg"
        alt="Member One"
        width={96}
        height={96}
        className="team-photo"
      />

      <div className="member-info">
        <p className="member-number">GROUP MEMBER 01</p>
        <h3>CHRISTAN LUCES</h3>
        <p className="member-role">Frontend Developer</p>
      </div>
    </article>

    <article className="team-member">
      <Image
        src="/team/member2.jpg"
        alt="Member Two"
        width={96}
        height={96}
        className="team-photo"
      />

      <div className="member-info">
        <p className="member-number">GROUP MEMBER 02</p>
        <h3>PRINCESS LORYN GESTA</h3>
        <p className="member-role">UI/UX Designer</p>
      </div>
    </article>

    <article className="team-member">
      <Image
        src="/team/member3.jpg"
        alt="Member Three"
        width={96}
        height={96}
        className="team-photo"
      />

      <div className="member-info">
        <p className="member-number">GROUP MEMBER 03</p>
        <h3>ALSHEENA JE</h3>
        <p className="member-role">Backend Developer</p>
      </div>
    </article>
  </div>
</section>     

     <ContactForm />

      <ContactForm />

      <footer>
        © 2026 Student Dev Collective. Built with passion and teamwork.
      </footer>
    </main>
  );
}
  