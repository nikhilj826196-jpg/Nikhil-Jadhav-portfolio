import { useState, useEffect } from "react";
import { navLinks } from "../config/portfolio";
import ThemeSelector from "./ThemeSelector";

const navIcons = {
  Home: "fa-solid fa-house-chimney",
  About: "fa-solid fa-user",
  Skills: "fa-solid fa-laptop-code",
  Projects: "fa-solid fa-briefcase",
  Contact: "fa-solid fa-envelope",
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 60);
      const pos = window.scrollY + 140;
      let cur = "home";
      document.querySelectorAll("section[id]").forEach((s) => {
        if (pos >= s.offsetTop && pos < s.offsetTop + s.offsetHeight) cur = s.id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setOpen(false);
        document.body.classList.remove("sidebar-open");
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const close = () => {
    setOpen(false);
    document.body.classList.remove("sidebar-open");
  };

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      document.body.classList.add("sidebar-open");
    } else {
      document.body.classList.remove("sidebar-open");
    }
  };

  return (
    <>
      {/* Sidebar backdrop — dims & blurs the page behind the sidebar */}
      <div
        className={`sidebar-backdrop${open ? " visible" : ""}`}
        onClick={close}
        aria-hidden="true"
      />

      <header className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">

          {/* Logo */}
          <a href="#home" className="logo" onClick={close}>
            <img src="/favicon.svg" alt="NJ Logo" className="logo-img" />
            <span className="logo-text">Nikhil <span className="la">Jadhav</span></span>
          </a>

          {/* Desktop Nav links */}
          <nav className="nav-desktop" aria-label="Main navigation">
            <ul className="nav-links">
              {navLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className={`nav-link${active === item.toLowerCase() ? " active" : ""}`}
                    onClick={close}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right actions */}
          <div className="nav-right">
            <ThemeSelector />
            <a href="#contact" className="btn btn-p btn-sm nav-hire-btn" onClick={close}>
              Hire Me
            </a>
            <button
              className={`burger${open ? " open" : ""}`}
              onClick={toggle}
              aria-label="Toggle sidebar menu"
              aria-expanded={open}
            >
              <span className="bbar" />
              <span className="bbar" />
              <span className="bbar" />
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar drawer — slides in from the right */}
      <aside className={`nav-sidebar${open ? " open" : ""}`} aria-label="Sidebar navigation">
        {/* Sidebar header */}
        <div className="sidebar-head">
          <a href="#home" className="logo sidebar-logo" onClick={close}>
            <img src="/favicon.svg" alt="NJ Logo" className="logo-img" />
            <span className="logo-text">Nikhil <span className="la">Jadhav</span></span>
          </a>
          <button className="sidebar-close" onClick={close} aria-label="Close menu">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* Sidebar nav links */}
        <nav className="sidebar-nav">
          <ul className="sidebar-links">
            {navLinks.map((item, i) => (
              <li key={item} style={{ "--i": i }}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className={`sidebar-link${active === item.toLowerCase() ? " active" : ""}`}
                  onClick={close}
                >
                  <span className="sidebar-link-icon">
                    <i className={navIcons[item] || "fa-solid fa-circle"} />
                  </span>
                  <span className="sidebar-link-text">{item}</span>
                  <span className="sidebar-link-arrow">
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar footer */}
        <div className="sidebar-footer">
          <a href="#contact" className="btn btn-p sidebar-hire-btn" onClick={close}>
            <i className="fa-solid fa-paper-plane" />
            Hire Me
          </a>
          <p className="sidebar-tagline">Let's build something great.</p>
        </div>
      </aside>
    </>
  );
}
