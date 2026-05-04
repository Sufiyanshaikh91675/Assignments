import "./App.css";

function App() {
  return (
    <>
      <nav>
        <h2>My Portfolio</h2>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#resume">Resume</a>
        <a href="#contact">Contact</a>
      </nav>

      <section id="about">
        <h1>About Me</h1>
        <p>
          Hello, I am a React developer. I create responsive and user-friendly
          websites.
        </p>
      </section>

      <section id="projects">
        <h1>Projects</h1>
        <div>
          <h3>Project 1</h3>
          <p>React portfolio website.</p>
        </div>
        <div>
          <h3>Project 2</h3>
          <p>Task management application.</p>
        </div>
      </section>

      <section id="skills">
        <h1>Skills</h1>
        <p>HTML, CSS, JavaScript, React</p>
      </section>

      <section id="resume">
        <h1>Resume</h1>
        <a href="/resume.pdf" target="_blank">View Resume</a>
      </section>

      <section id="contact">
        <h1>Contact</h1>
        <p>Email: yourname@example.com</p>
        <p>Phone: 9876543210</p>
      </section>
    </>
  );
}

export default App;