import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CONTACT_METHODS, PAGES, trackContactClick } from "../measurement/index.js";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Name and Title */}
          <div className="text-gray-600">
            <span className="font-medium">Akil Khatri</span> • Software Developer
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href="https://github.com/AK1239"
              aria-label="Visit Akil Khatri's GitHub profile"
              onClick={() => trackContactClick({ method: CONTACT_METHODS.GITHUB, page: PAGES.PORTFOLIO_FOOTER })}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/_akil_khatri"
              aria-label="Visit Akil Khatri's X profile"
              onClick={() => trackContactClick({ method: CONTACT_METHODS.X, page: PAGES.PORTFOLIO_FOOTER })}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              <FaXTwitter className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/akil-khatri-dev/"
              aria-label="Visit Akil Khatri's LinkedIn profile"
              onClick={() => trackContactClick({ method: CONTACT_METHODS.LINKEDIN, page: PAGES.PORTFOLIO_FOOTER })}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
