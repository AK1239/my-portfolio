import { useState, useRef } from "react";
import { CSSTransition } from "react-transition-group";
import { Link } from "react-scroll";
import { PAGES, trackCvDownload } from "../measurement/index.js";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const nodeRef = useRef(null);

  const navLinks = [
    { to: "home", label: "Home" },
    { to: "about", label: "About" },
    { to: "projects", label: "Projects" },
    { to: "testimonials", label: "Testimonials" },
    { to: "contact", label: "Contact" },
  ];

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-sm z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a
              href="#"
              className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors duration-300"
            >
              AK
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  duration={800}
                  className={`nav-link cursor-pointer ${
                    activeSection === link.to ? "text-blue-600 font-semibold" : ""
                  }`}
                  onSetActive={() => setActiveSection(link.to)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="/akil-cv.pdf"
                onClick={() => trackCvDownload({ page: PAGES.PORTFOLIO_NAVBAR })}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link cursor-pointer"
              >
                Resume
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <CSSTransition
        in={isMenuOpen}
        timeout={300}
        classNames="mobile-menu"
        unmountOnExit
        nodeRef={nodeRef}
      >
        <div ref={nodeRef} className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                spy={true}
                smooth={true}
                duration={800}
                className={`nav-link block cursor-pointer ${
                  activeSection === link.to ? "text-blue-600 font-semibold" : ""
                }`}
                onClick={() => {
                  setIsMenuOpen(false);
                  setActiveSection(link.to);
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/akil-cv.pdf"
              onClick={() => trackCvDownload({ page: PAGES.PORTFOLIO_NAVBAR })}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link block cursor-pointer"
            >
              Resume
            </a>
          </div>
        </div>
      </CSSTransition>
    </nav>
  );
};

export default Navbar;
