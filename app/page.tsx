export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            Ryan CPS Project
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#ai">AI</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="bg-light py-5 border-bottom">
        <div className="container py-4">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-3">Hi, I’m Ryan Hallamon</h1>
              <p className="lead text-secondary mb-4">
                Computer Science student building modern web apps. This portfolio is made with
                Next.js + Bootstrap and includes an AI feature.
              </p>
             <div className="d-flex gap-2 flex-wrap">
  <a className="btn btn-dark btn-lg" href="#projects">
    View Projects
  </a>

  <a
    className="btn btn-primary btn-lg"
    href="https://www.linkedin.com/in/ryan-hallamon-537a40182/"
    target="_blank"
    rel="noopener noreferrer"
  >
    LinkedIn
  </a>
</div>
            </div>
  <div className="col-lg-4 text-center">
  <img
    src="/profile.jpg"
    alt="Ryan Hallamon"
    className="img-fluid rounded shadow"
    style={{ maxWidth: "300px" }}
  />
</div>
          </div>
        </div>
      </header>

   {/* ABOUT */}
<section id="about" className="py-5">
  <div className="container">
    <h2 className="fw-bold mb-4">About Me</h2>

    <div className="row g-4">
      <div className="col-md-6">
        <h5 className="fw-semibold">Education</h5>
        <p className="text-secondary mb-2">
          B.S. in Computer Science (Information Systems)
        </p>
        <p className="text-secondary">
          Kean University • Expected Graduation: 2026
        </p>

        <h6 className="fw-semibold mt-3">Relevant Coursework</h6>
        <ul className="text-secondary">
          <li>CPS-3250 Operating Systems</li>
          <li>CPS-3740 Database Management</li>
          <li>CPS-3500 Web Server Programming</li>
        </ul>
      </div>

      <div className="col-md-6">
        <h5 className="fw-semibold">Technical Skills</h5>
        <ul className="text-secondary">
          <li>JavaScript / TypeScript</li>
          <li>React & Next.js (App Router)</li>
          <li>Bootstrap</li>
          <li>Node.js</li>
          <li>Git & GitHub</li>
          <li>Unity (2D development)</li>
        </ul>
      </div>
    </div>
  </div>
</section>
      {/* PROJECTS */}
<section id="projects" className="py-5 bg-light border-top border-bottom">
  <div className="container">
    <h2 className="fw-bold mb-4">Projects</h2>

    <div className="row g-4">
      <div className="col-md-4">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h5 className="card-title fw-bold">xv6 Operating System Project</h5>
            <p className="card-text text-secondary">
              Modified the xv6 kernel by implementing custom system calls 
              including shutdown functionality and user-space printing.
            </p>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h5 className="card-title fw-bold">Next.js Portfolio with AI</h5>
            <p className="card-text text-secondary">
              Built a responsive portfolio using Next.js and Bootstrap 
              with integrated AI content generation.
            </p>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h5 className="card-title fw-bold">Unity 2D Game Prototype</h5>
            <p className="card-text text-secondary">
              Designed a tile-based 2D environment with sprite slicing, 
              tilemaps, and custom map layers.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* EXPERIENCE */}
<section id="experience" className="py-5">
  <div className="container">
    <h2 className="fw-bold mb-4">Experience</h2>

    <div className="mb-4">
      <h5 className="fw-semibold">Personal Trainer</h5>
      <p className="text-secondary mb-1">Snap Fitness / Independent Coaching</p>
      <ul className="text-secondary">
        <li>Designed structured training programs for clients</li>
        <li>Tracked progress metrics and performance analytics</li>
        <li>Built personal brand "Hallamon Fitness"</li>
      </ul>
    </div>
  </div>
</section>

      {/* CONTACT */}
      <section id="contact" className="py-5 bg-dark text-white">
        <div className="container">
          <h2 className="fw-bold mb-3">Contact</h2>
          <p className="text-white-50 mb-4">
            Email: Hallamor@kean.edu • GitHub: (add link)
          </p>
          <a className="btn btn-outline-light" href="#top">Back to top</a>
        </div>
      </section>
    </main>
  );
}