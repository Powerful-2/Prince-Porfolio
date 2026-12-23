import { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { EDITORIAL_EASE } from "../utils/motion";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const navItems = [
    { label: "About", id: "about" },
    { label: "Work", id: "work" },
    { label: "Skills", id: "skills" },
    { label: "Journey", id: "journey" },
    /* { label: "Contact", id: "contact" }, */
  ];

  const handleMobileNav = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);

    setTimeout(() => {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", `#${targetId}`);
      }
    }, 120);
  };

  return (
    <motion.header
      className="editorial-nav-wrapper"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
    >
      <nav className="editorial-nav container" aria-label="Primary Navigation">
        {<a
          href="#home"
          className="editorial-logo"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
            window.history.pushState(null, "", window.location.pathname);
          }}
        >
          {personalInfo.brandName}
        </a>}

        <ul className="editorial-nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-right-actions">
          <a href="#contact" className="nav-cta-btn">
            LET'S TALK <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Flame-Orange Scroll Progress Line */}
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          >
            <ul className="mobile-nav-list container">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleMobileNav(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
