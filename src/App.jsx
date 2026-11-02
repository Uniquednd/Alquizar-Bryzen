import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
} from "react-router-dom";

import "./index.css";

// ================= HEADER =================
function Header() {
  return (
    <header className="header">
      <h2>My Portfolio</h2>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}

// ================= FOOTER =================
function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 My Portfolio. All rights reserved.</p>
      <p>Created using React.</p>
    </footer>
  );
}

// ================= SHARED LAYOUT =================
function MainLayout() {
  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

// ================= HOME PAGE =================
function Home() {
  return (
    <section className="page">
      <h1>Welcome to My Portfolio</h1>

      <h2>Hello! I'm Alquizar, Bryzen.</h2>

      <p>
        Welcome to my personal portfolio! I am an Information
        Technology student who is learning web development,
        programming, and modern technologies.
      </p>

      <p>
        This website showcases my background, skills, and
        projects as I continue to improve my abilities.
      </p>
    </section>
  );
}

// ================= ABOUT PAGE =================
function About() {
  return (
    <section className="page">
      <h1>About Me</h1>

      <p>
        I am a Bachelor of Science in Information Technology
        student interested in programming, web development,
        and technology. I enjoy learning new skills and
        creating applications that solve everyday problems.
      </p>

      <h2>My Skills</h2>

      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
        <li>Basic Programming</li>
        <li>Problem Solving</li>
      </ul>

      <h2>My Goal</h2>

      <p>
        My goal is to improve my programming skills and
        develop useful and user-friendly applications.
      </p>
    </section>
  );
}

// ================= PROJECTS PAGE =================
function Projects() {
  const projects = [
    {
      title: "CodeLogic Trainer",
      description:
        "An educational application designed to help students practice programming logic.",
    },
    {
      title: "TaskTrack",
      description:
        "A task management application for organizing daily activities and tracking progress.",
    },
    {
      title: "FocusFlow",
      description:
        "A Pomodoro study timer application that helps students manage their study time.",
    },
  ];

  return (
    <section className="page">
      <h1>My Projects</h1>

      <p>
        Here are some projects I have explored during my studies.
      </p>

      <div className="projects-container">
        {projects.map((project, index) => (
          <article className="project-card" key={index}>
            <div className="project-image">
              Project {index + 1}
            </div>

            <h2>{project.title}</h2>

            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// ================= CONTACT PAGE =================
function Contact() {
  return (
    <section className="page">
      <h1>Contact Me</h1>

      <p>
        Thank you for visiting my portfolio!
        You can contact me using the information below.
      </p>

      <div className="contact-info">
        <p>Email: 202310862@Gordoncollege.edu.ph</p>
        <p>GitHub: Your GitHub Profile</p>
      </div>

      <p>
        I am open to learning opportunities, collaboration,
        and projects related to Information Technology.
      </p>
    </section>
  );
}

// ================= APPLICATION ROUTES =================
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;