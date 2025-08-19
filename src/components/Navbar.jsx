import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSpring, useTrail, animated } from "@react-spring/web";
import { Navbar as BSNavbar, Nav, Container } from "react-bootstrap";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaWhatsapp, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Navbar.css";
import SilmunLogo from "../assets/navbar/LogoImage.svg";

const AnimatedNavbar = animated(BSNavbar);

function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  const handleToggle = () => setExpanded((prev) => !prev);
  const handleNavClick = () => setExpanded(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/testimonials", label: "Testimonials" },
    { to: "/contact", label: "Contact" },
  ];

  // Whole-navbar slide-in (left -> right) on mount
  const slideIn = useSpring({
    from: { transform: "translateX(-110%)", opacity: 0 },
    to: { transform: "translateX(0%)", opacity: 1 },
    config: { tension: 210, friction: 24 },
    delay: 50,
  });

  // Staggered trail for nav links
  const linksTrail = useTrail(navLinks.length, {
    from: { opacity: 0, transform: "translateX(-12px)" },
    to: { opacity: 1, transform: "translateX(0px)" },
    delay: 250, // starts after the navbar is mostly in
    config: { tension: 250, friction: 20 },
  });

  // Stagger for right-side social icons (desktop)
  const socialsTrail = useTrail(3, {
    from: { opacity: 0, transform: "translateX(12px)" },
    to: { opacity: 1, transform: "translateX(0px)" },
    delay: 350,
    config: { tension: 250, friction: 20 },
  });

  return (
    <AnimatedNavbar
      expand="lg"
      expanded={expanded}
      onToggle={handleToggle}
      className="custom-navbar fixed-top"
      style={slideIn}
    >
      <Container className="navbar-container">
        {/* Left: Logo */}
        <BSNavbar.Brand as={Link} to="/" className="navbar-brand-logo">
          <img src={SilmunLogo} alt="Logo" className="navbar-logo" />
        </BSNavbar.Brand>

        {/* Toggler Icon */}
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" className="custom-toggler">
          {expanded ? <HiX className="custom-bars-icon" /> : <HiMenuAlt3 className="custom-bars-icon" />}
        </BSNavbar.Toggle>

        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="nav-center text-uppercase">
            {linksTrail.map((style, idx) => {
              const { to, label } = navLinks[idx];
              return (
                <animated.div style={style} key={to}>
                  <Nav.Link
                    as={Link}
                    to={to}
                    onClick={handleNavClick}
                    className={location.pathname === to ? "active-link" : ""}
                  >
                    {label}
                  </Nav.Link>
                </animated.div>
              );
            })}

            {/* Mobile view: Social icons below links */}
            <div className="social-icons social-icons-mobile d-lg-none">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
              >
                <FaWhatsapp />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
              >
                <FaLinkedin />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
              >
                <FaEnvelope />
              </a>
            </div>
          </Nav>

          {/* Desktop view: Social icons on right (with trail) */}
          <div className="social-icons d-none d-lg-flex">
            {socialsTrail.map((style, i) => (
              <animated.a
                key={i}
                style={style}
                href={
                  i === 0
                    ? "https://wa.me/923484149332"
                    : i === 1
                    ? "https://www.linkedin.com/in/ali-mehroz-a1ba9a226/"
                    : "mailto:your.email@example.com"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
              >
                {i === 0 ? <FaWhatsapp /> : i === 1 ? <FaLinkedin /> : <FaEnvelope />}
              </animated.a>
            ))}
          </div>
        </BSNavbar.Collapse>
      </Container>
    </AnimatedNavbar>
  );
}

export default Navbar;