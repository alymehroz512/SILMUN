import React, { useState, useEffect, useRef } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { motion, useInView, useAnimation } from "framer-motion";
import "../styles/Contact.css";
import ContactBackground from "../assets/contact/contactbackground.png";

function Contact() {
  const [formStatus, setFormStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
  });

  // Refs and animation controls for sections
  const heroSectionRef = useRef(null);
  const secondSectionRef = useRef(null);
  const heroSectionInView = useInView(heroSectionRef, {
    once: false,
    margin: "-20% 0px",
  });
  const secondSectionInView = useInView(secondSectionRef, {
    once: false,
    margin: "-20% 0px",
  });
  const heroSectionControls = useAnimation();
  const secondSectionControls = useAnimation();

  // Animation variants for sections and inputs (top to bottom with blur)
  const topToBottom = {
    hidden: { opacity: 0, y: -100, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // Animation variants for contact cards (left and right)
  const cardVariantsLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const cardVariantsRight = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Control hero section animation
  useEffect(() => {
    if (heroSectionInView) {
      heroSectionControls.start("visible");
    } else {
      heroSectionControls.start("hidden");
    }
  }, [heroSectionInView, heroSectionControls]);

  // Control second section animation
  useEffect(() => {
    if (secondSectionInView) {
      secondSectionControls.start("visible");
    } else {
      secondSectionControls.start("hidden");
    }
  }, [secondSectionInView, secondSectionControls]);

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
      {/* HERO SECTION */}
      <section
        className="section section--hero"
        style={{ backgroundImage: `url(${ContactBackground})` }}
        ref={heroSectionRef}
      >
        <div className="container hero">
          <motion.div
            className="row justify-content-start hero__row mt-5 mb-5"
            variants={topToBottom}
            initial="hidden"
            animate={heroSectionControls}
          >
            <motion.div
              className="col-md-6 hero__col hero__col--content text-start"
            style={{ marginTop: "5rem" }} 
              variants={topToBottom}
            >
              <motion.span
                className="hero__title text-uppercase mt-5"
                style={{ color: "#07FBFF" }}
                variants={topToBottom}
              >
                Let's Connect
              </motion.span>
              <motion.h1
                className="second__title text-start mb-5 fw-light"
                style={{ color: "#fff" }}
                variants={topToBottom}
              >
                Unlock measurable results
              </motion.h1>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECOND SECTION */}
      <section
        className="section section--second mt-0 mb-5"
        ref={secondSectionRef}
      >
        <div className="container-fluid second">
          <motion.div
            variants={topToBottom}
            initial="hidden"
            animate={secondSectionControls}
          >
            <div className="row g-5 mt-3 mb-3">
              {/* Left Column - Map */}
              <motion.div className="col-lg-6" variants={topToBottom}>
                <div className="map-container">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5129.108663382336!2d74.24209506476058!3d31.470367010265004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391902245bc4294f%3A0x9a47429d6bf27e0d!2s82%2C%20Block%20J1%20Block%20J%201%20Phase%202%20Johar%20Town%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1749845068101!5m2!1sen!2s"
                    width="100%"
                    height="400"
                    style={{ borderRadius: "40px" }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Map"
                  ></iframe>
                </div>
              </motion.div>

              {/* Right Column - Contact Form */}
              <motion.div className="col-lg-6" variants={topToBottom}>
                <motion.h3
                  className="form__title text-start mb-4"
                  style={{ color: "#222222" }}
                  variants={topToBottom}
                >
                  Contact Form
                </motion.h3>
                {formStatus === "success" && (
                  <motion.div
                    className="alert alert-success"
                    role="alert"
                    variants={topToBottom}
                  >
                    Message sent successfully!
                  </motion.div>
                )}
                <div role="form" onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <motion.div
                        className="form-floating"
                        variants={topToBottom}
                      >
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
                      </motion.div>
                    </div>
                    <div className="col-md-6">
                      <motion.div
                        className="form-floating"
                        variants={topToBottom}
                      >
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
                      </motion.div>
                    </div>
                    <div className="col-md-6">
                      <motion.div
                        className="form-floating"
                        variants={topToBottom}
                      >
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
                      </motion.div>
                    </div>
                    <div className="col-md-6">
                      <motion.div
                        className="form-floating"
                        variants={topToBottom}
                      >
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
                      </motion.div>
                    </div>
                    <div className="col-12">
                      <motion.div
                        className="form-floating"
                        variants={topToBottom}
                      >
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
                      </motion.div>
                    </div>
                    <div className="col-12 text-start">
                      <motion.button
                        type="submit"
                        className="btn submit-btn text-uppercase"
                        style={{
                          backgroundColor: "var(--card-button)",
                          color: "var(--white)",
                          borderRadius: "50px",
                        }}
                        onClick={handleSubmit}
                        variants={topToBottom}
                      >
                        Submit
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Cards */}
            <div className="row g-4 mt-4 contact-cards justify-content-center">
              <motion.div
                className="col-12 col-sm-6 col-md-4"
                variants={cardVariantsLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="contact-card">
                  <FaMapMarkerAlt className="contact-icon" aria-hidden="true" />
                  <p className="contact-card-text">
                    121 King Street, 32 Jacob Way Collegeville, PA – 19426 USA
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="col-12 col-sm-6 col-md-4"
                variants={cardVariantsRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="contact-card">
                  <FaPhoneAlt className="contact-icon" aria-hidden="true" />
                  <p className="contact-card-text">
                    +1(800) 060-07-30
                    <br />
                    +2(800) 030-09-85
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="col-12 col-sm-6 col-md-4"
                variants={cardVariantsLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="contact-card">
                  <FaEnvelope className="contact-icon" aria-hidden="true" />
                  <p className="contact-card-text">
                    yoganco@example.com
                    <br />
                    yoganco@example.com
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Contact;
