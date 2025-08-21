import React, { useState, useCallback } from "react";
import { useSpring, animated as Animated } from "@react-spring/web";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import "../styles/Contact.css";
import ContactBackground from "../assets/contact/contactbackground.svg";

function Contact() {
  const [formStatus, setFormStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
  });

  // Animation for the first section
  const firstSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 200,
  });

  // Animation for the second section
  const secondSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-30px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 400,
  });

  // Animation for inputs
  const inputSpring = useSpring({
    from: { transform: "scale(1)" },
    to: { transform: "scale(1)" },
    config: { tension: 200, friction: 12 },
  });

  // tsParticles init
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setFormStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        project: "",
        message: "",
      });
      setTimeout(() => setFormStatus(null), 3000);
    }, 1000);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <>
      {/* FIRST SECTION */}
      <section className="section section--first">
        <Particles
          id="tsparticles"
          init={particlesInit}
          className="hero__particles"
          options={{
            fullScreen: { enable: false },
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
                resize: true,
              },
              modes: { repulse: { distance: 100, duration: 0.4 } },
            },
            particles: {
              color: { value: "#07FBFF" },
              links: {
                color: "#07FBFF",
                distance: 150,
                enable: true,
                opacity: 0.5,
                width: 1,
              },
              move: {
                enable: true,
                speed: 1.5,
                outModes: { default: "bounce" },
              },
              number: { value: 50, density: { enable: true, area: 800 } },
              opacity: { value: 0.5 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 5 } },
            },
            detectRetina: true,
          }}
        />
        <div
          className="first__background"
          style={{ backgroundImage: `url(${ContactBackground})` }}
        ></div>
        <div className="container first">
          <div className="row justify-content-start first__row mt-5 mb-5">
            <Animated.div
              style={firstSectionSpring}
              className="col-md-8 first__col first__col--content text-start"
            >
              <h1
                className="first__title text-capitalize mt-5"
                style={{ color: "#07FBFF" }}
              >
                Contact Us
              </h1>
              <p
                className="second__title text-capitalize text-start mb-5"
                style={{ color: "#fff", fontSize: "1.4rem" }}
              >
                Reach out to connect with top talent and enhance your business
                performance.
              </p>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION */}
      <section className="section section--second mt-5 mb-5">
        <div className="container-fluid second">
          <Animated.div style={secondSectionSpring}>
            <div className="row g-5 mt-3 mb-3">
              {/* Left Column - Map */}
              <div className="col-lg-6">
                <div className="map-container">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537363153167!3d-37.81627977975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5774f8c8a8c8c8c!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1631234567890"
                    width="100%"
                    height="400"
                    style={{ borderRadius: "40px" }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Map"
                  ></iframe>
                </div>
              </div>
              {/* Right Column - Contact Form */}
              <div className="col-lg-6">
                <h3
                  className="form__title text-start mb-4"
                  style={{ color: "#222222" }}
                >
                  Contact Form
                </h3>
                {formStatus === "success" && (
                  <div className="alert alert-success" role="alert">
                    Message sent successfully!
                  </div>
                )}
                <div role="form" onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <Animated.div style={inputSpring}>
                        <div className="form-floating">
                          <input
                            type="text"
                            className="form-control"
                            id="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            aria-required="true"
                            style={{ borderRadius: "13px" }}
                          />
                          <label htmlFor="name">Your Name</label>
                        </div>
                      </Animated.div>
                    </div>
                    <div className="col-md-6">
                      <Animated.div style={inputSpring}>
                        <div className="form-floating">
                          <input
                            type="email"
                            className="form-control"
                            id="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            aria-required="true"
                            style={{ borderRadius: "13px" }}
                          />
                          <label htmlFor="email">Email Address</label>
                        </div>
                      </Animated.div>
                    </div>
                    <div className="col-md-6">
                      <Animated.div style={inputSpring}>
                        <div className="form-floating">
                          <input
                            type="tel"
                            className="form-control"
                            id="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            aria-required="true"
                            style={{ borderRadius: "13px" }}
                          />
                          <label htmlFor="phone">Phone Number</label>
                        </div>
                      </Animated.div>
                    </div>
                    <div className="col-md-6">
                      <Animated.div style={inputSpring}>
                        <div className="form-floating">
                          <input
                            type="text"
                            className="form-control"
                            id="project"
                            placeholder="Project Details"
                            value={formData.project}
                            onChange={handleInputChange}
                            required
                            aria-required="true"
                            style={{ borderRadius: "13px" }}
                          />
                          <label htmlFor="project">Subject Matter</label>
                        </div>
                      </Animated.div>
                    </div>
                    <div className="col-12">
                      <Animated.div style={inputSpring}>
                        <div className="form-floating">
                          <textarea
                            className="form-control"
                            id="message"
                            placeholder="Write Message"
                            value={formData.message}
                            onChange={handleInputChange}
                            required
                            aria-required="true"
                            style={{
                              borderRadius: "13px",
                              minHeight: "150px",
                              maxHeight: "150px",
                              resize: "none",
                            }}
                          ></textarea>
                          <label htmlFor="message">Inquiry Details</label>
                        </div>
                      </Animated.div>
                    </div>
                    <div className="col-12 text-start">
                      <button
                        type="submit"
                        className="btn submit-btn"
                        style={{
                          backgroundColor: "var(--card-button)",
                          color: "var(--white)",
                        }}
                        onClick={handleSubmit}
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Contact Cards */}
            <div className="row g-4 mt-4 contact-cards">
              <div className="col-md-4">
                <div className="contact-card text-center">
                  <FaMapMarkerAlt className="contact-icon" />
                  <p className="contact-card-text">
                    121 King Street, 32 Jacob Way Collegeville, PA – 19426 USA
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="contact-card text-center">
                  <FaPhoneAlt className="contact-icon" />
                  <p className="contact-card-text">
                    +1(800) 060-07-30
                    <br />
                    +2(800) 030-09-85
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="contact-card text-center">
                  <FaEnvelope className="contact-icon" />
                  <p className="contact-card-text">
                    yoganco@example.com
                    <br />
                    yoganco@example.com
                  </p>
                </div>
              </div>
            </div>
          </Animated.div>
        </div>
      </section>
    </>
  );
}

export default Contact;