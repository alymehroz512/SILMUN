import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaPhone,
} from "react-icons/fa";
import { useSpring, animated as Animated } from "@react-spring/web";
import FooterLogo from "../assets/footer/footerLogo.svg";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Pulse animation for hr with shadow and background color
  const pulse = useSpring({
    from: {
      backgroundColor: "#FFFFFF",
      boxShadow: "0 0 10px 2px rgba(255, 255, 255, 0.7)",
    },
    to: {
      backgroundColor: "#07FBFF",
      boxShadow: "0 0 10px 2px rgba(7, 251, 255, 0.7)",
    },
    config: { tension: 100, friction: 20, mass: 5 }, // Slow, fluid pulse
    loop: { reverse: true },
  });

  return (
    <footer className="footer bg-cover bg-center text-white">
      <Container className="h-100 d-flex flex-column">
        <Row className="flex-grow-1 align-content-center">
          {/* Left Column: Logo, Description */}
          <Col md={6} className="text-start text-md-start mb-4 mt-4">
            <img
              src={FooterLogo}
              alt="Company Logo"
              className="footer-logo img-fluid"
            />
            <p className="mt-4 mb-0">
              Optimizing organizational growth with distinguished talent
              acquisition solutions.
            </p>
          </Col>

          {/* Middle Column: Quick Links */}
          <Col md={3} className="text-start mb-4">
            <h5 className="mb-3 fw-semibold quick-links">Quick Links</h5>
            <div className="footer-nav d-flex flex-column align-items-start">
              <Link to="/" className="text-white text-decoration-none">
                Home
              </Link>
              <Link to="/about" className="text-white text-decoration-none">
                About
              </Link>
              <Link to="/services" className="text-white text-decoration-none">
                Services
              </Link>
              {/* <Link to="/portfolio" className="text-white text-decoration-none">
                Portfolio
              </Link>
              <Link to="/testimonials" className="text-white text-decoration-none">
                Testimonials
              </Link> */}
              <Link to="/contact" className="text-white text-decoration-none">
                Contact Us
              </Link>
            </div>
          </Col>

          {/* Right Column: Contact Info */}
          <Col md={3} className="text-start text-md-right mb-4">
            <h5 className="mb-3 fw-semibold contact-links">Contact Us</h5>
            <div className="contact-info d-flex flex-column align-items-start align-items-md-start">
              <span className="mb-2 d-inline-flex align-items-start">
                <FaMapMarkerAlt
                  className="me-2 mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="m-0 p-0">
                  121 King Street, 32 Jacob Way Collegeville, PA – 19426 USA
                </span>
              </span>

              <span className="mb-2 d-inline-flex align-items-start">
                <FaEnvelope
                  className="me-2 mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="m-0 p-0">fsaeed@silmuninc.com</span>
              </span>

              <span className="d-inline-flex align-items-start">
                <FaPhone
                  className="me-2 mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="m-0 p-0">+1 218-831-0231</span>
              </span>
            </div>
          </Col>
        </Row>
        {/* Animated HR with shadow */}
        <Animated.hr style={pulse} className="footer-hr mb-0" />
        <Row className="copyright align-items-center">
          <Col xs={6} className="text-start py-0">
            <p className="mb-0">
              &copy; {currentYear}{" "}
              <span className="text-uppercase" style={{ fontWeight: "bold" }}>
                <span style={{ color: "#07FBFF" }}>S</span>
                <span style={{ color: "#FFFFFF" }}>ilmun</span>
              </span>{" "}
              - Where Talent Meets Opportunity.
            </p>
          </Col>
          <Col xs={6} className="text-end py-0">
            <div className="social-icons">
              <a
                href="https://www.linkedin.com/company/silmun-inc/"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-1 social-icon"
              >
                <FaLinkedinIn style={{ marginLeft: "1px", marginTop: "1px" }} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-1 social-icon"
              >
                <FaFacebookF style={{ marginLeft: "1px", marginTop: "1px" }} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-1 social-icon"
              >
                <FaInstagram style={{ marginLeft: "1px", marginTop: "1px" }} />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
