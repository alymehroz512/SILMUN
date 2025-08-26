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
  const firstSectionRef = useRef(null);
  const secondSectionRef = useRef(null);
  const firstSectionInView = useInView(firstSectionRef, { once: false, margin: "-20% 0px" });
  const secondSectionInView = useInView(secondSectionRef, { once: false, margin: "-20% 0px" });
  const firstSectionControls = useAnimation();
  const secondSectionControls = useAnimation();

  // Animation variants for sections and inputs (top to bottom with blur)
  const topToBottom = {
    hidden: { opacity: 0, y: -100, filter: "blur(5px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  // Animation variants for contact cards (left and right)
  const cardVariantsLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const cardVariantsRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  // Control first section animation
  useEffect(() => {
    if (firstSectionInView) {
      firstSectionControls.start("visible");
    } else {
      firstSectionControls.start("hidden");
    }
  }, [firstSectionInView, firstSectionControls]);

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
      {/* FIRST SECTION */}
      <motion.section
        className="section section--first"
        style={{ backgroundImage: `url(${ContactBackground})` }}
        ref={firstSectionRef}
        initial="hidden"
        animate={firstSectionControls}
        variants={topToBottom}
      >
        <div className="container first">
          <motion.div
            className="row justify-content-start first__row mt-5 mb-5"
            variants={topToBottom}
          >
            <motion.div
              className="col-md-8 first__col first__col--content text-start"
              variants={topToBottom}
            >
              <motion.h1
                className="first__title text-capitalize mt-5"
                style={{ color: "#07FBFF" }}
                variants={topToBottom}
              >
                Contact Us
              </motion.h1>
              <motion.p
                className="second__title text-start mb-5"
                style={{ color: "#fff" }}
                variants={topToBottom}
              >
                Reach out to connect with top talent and enhance your business
                performance.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* SECOND SECTION */}
      <motion.section
        className="section section--second mt-0 mb-5"
        ref={secondSectionRef}
        initial="hidden"
        animate={secondSectionControls}
        variants={topToBottom}
      >
        <div className="container-fluid second">
          <motion.div variants={topToBottom}>
            <div className="row g-5 mt-3 mb-3">
              {/* Left Column - Map */}
              <motion.div className="col-lg-6" variants={topToBottom}>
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
                      <motion.div className="form-floating" variants={topToBottom}>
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
                      <motion.div className="form-floating" variants={topToBottom}>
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
                      <motion.div className="form-floating" variants={topToBottom}>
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
                      <motion.div className="form-floating" variants={topToBottom}>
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
                      <motion.div className="form-floating" variants={topToBottom}>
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
                        className="btn submit-btn"
                        style={{
                          backgroundColor: "var(--card-button)",
                          color: "var(--white)",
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
            <div className="row g-4 mt-4 contact-cards">
              <motion.div
                className="col-md-4"
                variants={cardVariantsLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="contact-card text-center">
                  <FaMapMarkerAlt className="contact-icon" />
                  <p className="contact-card-text">
                    121 King Street, 32 Jacob Way Collegeville, PA – 19426 USA
                  </p>
                </div>
              </motion.div>
              <motion.div
                className="col-md-4"
                variants={cardVariantsRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="contact-card text-center">
                  <FaPhoneAlt className="contact-icon" />
                  <p className="contact-card-text">
                    +1(800) 060-07-30
                    <br />
                    +2(800) 030-09-85
                  </p>
                </div>
              </motion.div>
              <motion.div
                className="col-md-4"
                variants={cardVariantsLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="contact-card text-center">
                  <FaEnvelope className="contact-icon" />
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
      </motion.section>
    </>
  );
}

export default Contact;