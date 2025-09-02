import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSpring, useTrail, animated } from "@react-spring/web";
import { Navbar as BSNavbar, Nav, Container } from "react-bootstrap";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import "./Navbar.css";
import SilmunLogo from "../assets/navbar/LogoImage.svg";

const AnimatedNavbar = animated(BSNavbar);

function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 200;
      setScrolled(isScrolled);
    };

    const heroSection = document.querySelector(".hero-section");
    if (heroSection) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setScrolled(!entry.isIntersecting);
        },
        {
          root: null,
          threshold: 0.1,
        }
      );

      observer.observe(heroSection);
      return () => observer.unobserve(heroSection);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const handleToggle = () => setExpanded((prev) => !prev);
  const handleNavClick = () => setExpanded(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    // { to: "/portfolio", label: "Portfolio" },
    // {to: "/testimonials", label: "Testimonials"},
    { to: "/contact", label: "Contact Us" },
  ];

  const slideIn = useSpring({
    from: { transform: "translateX(-110%)", opacity: 0 },
    to: { transform: "translateX(0%)", opacity: 1 },
    config: { tension: 210, friction: 24 },
    delay: 50,
  });

  const linksTrail = useTrail(navLinks.length, {
    from: { opacity: 0, transform: "translateX(-12px)" },
    to: { opacity: 1, transform: "translateX(0px)" },
    delay: 250,
    config: { tension: 250, friction: 20 },
  });

  return (
    <AnimatedNavbar
      expand="lg"
      expanded={expanded}
      onToggle={handleToggle}
      className={`custom-navbar fixed-top ${scrolled ? "scrolled" : ""}`}
      style={slideIn}
    >
      <Container className="navbar-container">
        <BSNavbar.Brand as={Link} to="/" className="navbar-brand-logo">
          <img src={SilmunLogo} alt="Logo" className="navbar-logo" />
        </BSNavbar.Brand>

        <BSNavbar.Toggle aria-controls="basic-navbar-nav" className="custom-toggler">
          {expanded ? <HiX className="custom-bars-icon" /> : <HiMenuAlt3 className="custom-bars-icon" />}
        </BSNavbar.Toggle>

        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="nav-right text-uppercase">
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
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </AnimatedNavbar>
  );
}

export default Navbar;
