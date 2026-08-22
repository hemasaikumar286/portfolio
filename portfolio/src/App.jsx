import profile from "./assets/profile.jpg";
function App() {
  return (
    <>
      <h1>Likhitha</h1>
<img
  src={profile}
  alt="Profile"
  width="200"
/>
      <p>B.Tech Information Technology Student</p>

      <section>
        <h2>About Me</h2>

        <p>
          I am a passionate Information Technology student interested in
          Artificial Intelligence, Web Development, Data Analytics and Software
          Development.
        </p>
      </section>

      <section>
        <h2>Skills</h2>

        <ul>
          <li>Python</li>
          <li>Java</li>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>SQL</li>
          <li>Git</li>
          <li>GitHub</li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>

        <h3>AgriVision AI</h3>

        <p>
          AI-powered farming assistant that helps farmers detect diseases and
          improve crop management.
        </p>

        <h3>AI Medical Bot</h3>

        <p>
          AI chatbot that provides basic medical guidance using modern web
          technologies.
        </p>

        <h3>Language Translator</h3>

        <p>
          Web application that translates text between multiple languages.
        </p>
      </section>

      <section>
        <h2>Certifications</h2>

        <ul>
          <li>Deloitte Australia Data Analytics Job Simulation</li>
          <li>Python Internship</li>
        </ul>
      </section>

      <section>
        <h2>Contact</h2>

        <p>Email: your@email.com</p>

        <p>GitHub: https://github.com/yourusername</p>

        <p>LinkedIn: https://linkedin.com/in/yourprofile</p>
      </section>
    </>
  );
}

export default App;