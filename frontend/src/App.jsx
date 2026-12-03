
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Upload from './pages/Upload';


// Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Navigation
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import Payment from './pages/Payment';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">

      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
        <div className="container">

          <Link to="/home" className="navbar-brand fw-bold fs-4">
            MyWebsite
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">

            <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

              <NavLink
                to="/home"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded ${isActive ? 'active bg-white text-primary fw-bold' : 'text-white'}`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded ${isActive ? 'active bg-white text-primary fw-bold' : 'text-white'}`
                }
              >
                About
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded ${isActive ? 'active bg-white text-primary fw-bold' : 'text-white'}`
                }
              >
                Contact
              </NavLink>

              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded ${isActive ? 'active bg-white text-primary fw-bold' : 'text-white'}`
                }
              >
                Services
              </NavLink>
              
              <NavLink
                to="/upload"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded ${isActive ? 'active bg-white text-primary fw-bold' : 'text-white'}`
                }
              >
                Upload
              </NavLink>
            
            <NavLink
                to="/payment"
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded ${isActive ? 'active bg-white text-primary fw-bold' : 'text-white'}`
                }
              >
                Pay Now
              </NavLink>

            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container flex-grow-1 py-5">

        <div className="card border-0 shadow-sm rounded-3">
          <div className="card-body p-4 p-md-5">

            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/services" element={<Services />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="*" element={<Payment />} />
            </Routes>

          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-auto">
        <div className="container text-center">
          <p className="mb-1 fw-semibold">MyWebsite</p>
          <small className="text-white-50">
            &copy; {new Date().getFullYear()} MyWebsite. All Rights Reserved.
          </small>
        </div>
      </footer>

    </div>
  );
}

export default App;
