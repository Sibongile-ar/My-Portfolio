import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/main.scss";

function App() {
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#hero">
            🤍Sibongile Tech Lady🤍
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <br></br>
      <br></br>

      {/* Hero Section */}
      <section className="hero" id="hero">
          <img
              src="https://images.pexels.com/photos/5585793/pexels-photo-5585793.jpeg"
              alt="Avatar"
              className="rounded-circle me-2"
              width="150"
              height="150"
            />
        <div className="container text-center">
          <h1>Sibongile Anna Rathokwane</h1>
          <p>Aspiring Developer | Designer | Creator</p>
          <br />
          <a href="#projects" className="btn btn-primary">View My Work</a>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <h2>About Me</h2>
          <p>
            I’m a beginner React developer learning to build awesome apps with modern tools.
          </p>
        </div>
      </section>
<div className="row">
  <div className="col-md-4 mb-4">
    <div className="card h-100">
      <img
        src="https://images.pexels.com/photos/34030072/pexels-photo-34030072.jpeg"fluid
        className="card-img-top"
        alt="Project 1"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">Tech 1</h5>
        <p className="card-text">
wireless earbuds, but can also be referred to as Bluetooth earbuds, 
true wireless earbuds (TWS), or simply earphones.        </p>
        <a href="#" className="btn btn-outline-primary mt-auto">View Products</a>
      </div>
    </div>
  </div>

  <div className="col-md-4 mb-4">
    <div className="card h-100">
      <img
        src="https://images.pexels.com/photos/34030073/pexels-photo-34030073.jpeg"fluid
        className="card-img-top"
        alt="Project 2"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">Tech 2</h5>
        <p className="card-text">
smartphone is a type of cellphone with advanced computing capabilities, 
including a mobile operating system like iOS or Android.        </p>
        <a href="#" className="btn btn-outline-primary mt-auto">View Products</a>
      </div>
    </div>
  </div>

  <div className="col-md-4 mb-4">
    <div className="card h-100">
      <img
        src="https://images.pexels.com/photos/440320/pexels-photo-440320.jpeg"fluid
        className="card-img-top"
        alt="Project 3"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">Tech 3</h5>
        <p className="card-text">
a portable wearable computer that resembles a wristwatch. Most modern smartwatches 
are operated via a touchscreen, and rely on mobile apps.        </p>
        <a href="#" className="btn btn-outline-primary mt-auto">View Products</a>
      </div>
    </div>
  </div>
</div>


      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <h2>Contact</h2>
          <p>
            Email me at <a href="mailto:sibongilearathokwane@gmail.com">sibongilearathokwane@gmail.com</a>
          </p>
        </div>
      </section>
      
      {/* Footer */}
<footer className="bg-dark text-light text-center py-4 mt-5">
  <div className="container">
    <p className="mb-1">&copy; {new Date().getFullYear()} Sibongile Tech Lady. All rights reserved.</p>
    <p className="mb-0">
      Made with 💙 using React & Bootstrap
    </p>
  </div>
</footer>


    </div>
  );
}

export default App;

