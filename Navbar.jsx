import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";

export default function App() {
  return (
    <>
      {/* 🔹 Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark custom-navbar fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">MyPortfolio</a>

          <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-center" id="nav">
            <ul className="navbar-nav gap-4">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="d-flex gap-3 text-light fs-5">
            <i className="bi bi-twitter"></i>
            <i className="bi bi-facebook"></i>
            <i className="bi bi-instagram"></i>
            <i className="bi bi-linkedin"></i>
          </div>
        </div>
      </nav>

      {/* 🔹 Hero */}
      <section id="home" className="hero d-flex align-items-center text-center">
        <div className="container">
          <h1 className="display-4 fw-bold">Welcome to My Portfolio</h1>
          <p className="lead">I am a React Developer 🚀</p>
          <button className="btn btn-info px-4">Get Started</button>
        </div>
      </section>

      {/* 🔹 About (NO IMAGE) */}
      <section id="about" className="py-5 bg-light">
        <div className="container text-center">

          <h2 className="mb-4">About Me</h2>

          <p className="lead">
            Hello 👋, I am <strong>Harshit</strong>, a passionate Frontend Developer
            who loves building modern and responsive web applications.
          </p>

          <p>
            I specialize in <strong>React.js</strong>, <strong>JavaScript</strong>, 
            and <strong> Bootstrap</strong>. I enjoy creating clean UI designs and 
            solving real-world problems using code.
          </p>

          <p>
            My goal is to become a full-stack developer and work on impactful 
            projects that make a difference.
          </p>

          {/* Skills */}
          <div className="mt-4">
            <span className="badge bg-info me-2 p-2">React</span>
            <span className="badge bg-dark me-2 p-2">JavaScript</span>
            <span className="badge bg-secondary me-2 p-2">Bootstrap</span>
            <span className="badge bg-success p-2">CSS</span>
          </div>


        </div>
      </section>

      {/* 🔹 Services */}
      <section id="services" className="py-5">
        <div className="container text-center">
          <h2>Services</h2>

          <div className="row mt-4">
            <div className="col-md-4">
              <div className="card p-3 shadow">
                <i className="bi bi-code-slash fs-1 text-info"></i>
                <h5 className="mt-3">Web Development</h5>
                <p>Modern responsive websites.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow">
                <i className="bi bi-phone fs-1 text-info"></i>
                <h5 className="mt-3">App Design</h5>
                <p>Mobile-friendly UI design.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow">
                <i className="bi bi-bar-chart fs-1 text-info"></i>
                <h5 className="mt-3">SEO</h5>
                <p>Improve your ranking.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 Contact */}
      <section id="contact" className="py-5 bg-light">
        <div className="container text-center">
          <h2>Contact</h2>

          <form className="mt-4">
            <input className="form-control mb-3" placeholder="Your Name" />
            <input className="form-control mb-3" placeholder="Your Email" />
            <textarea className="form-control mb-3" placeholder="Message"></textarea>
            <button className="btn btn-info">Send Message</button>
          </form>
        </div>
      </section>

      {/* 🔹 Footer */}
      <footer className="text-center py-3 bg-dark text-light">
        © 2026 MyPortfolio | All Rights Reserved
      </footer>
    </>
  );
}