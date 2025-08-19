import React from "react";
import { useSpring, animated as Animated } from "@react-spring/web";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "../styles/Contact.css";
import ContactBackground from "../assets/contact/contactbackground.svg";

function Contact() {
  const firstSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 200,
  });

  const secondSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-30px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 400,
  });

  return (
    <>
      {/* FIRST SECTION */}
      <section className="section section--first">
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
            </Animated.div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION */}
      <section className="section section--second mt-5 mb-5">
        <div className="container-fluid second">
          <Animated.div style={secondSectionSpring}>
            <h1
              className="second__title text-capitalize text-center mb-5"
              style={{ color: "#222222" }}
            >
              Reach out to connect with top talent and enhance your business
              performance.
            </h1>
            <div className="row g-5 mt-3 mb-3">
              {/* Left Column - Map */}
              <div className="col-lg-6">
                <div className="map-container">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537363153167!3d-37.81627977975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5774f8c8a8c8c8c!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1631234567890"
                    width="100%"
                    height="450"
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
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          placeholder="Your Name"
                          required
                        />
                        <label htmlFor="name">Your Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          placeholder="Email Address"
                          required
                        />
                        <label htmlFor="email">Email Address</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="tel"
                          className="form-control"
                          id="phone"
                          placeholder="Phone Number"
                          required
                        />
                        <label htmlFor="phone">Phone Number</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="project"
                          placeholder="Project Details"
                          required
                        />
                        <label htmlFor="project">Project Details</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <textarea
                          className="form-control"
                          id="message"
                          placeholder="Write Message"
                          style={{ height: "150px" }}
                          required
                        ></textarea>
                        <label htmlFor="message">Write Message</label>
                      </div>
                    </div>
                    <div className="col-12 text-start">
                      <button
                        type="submit"
                        className="btn submit-btn"
                        style={{
                          backgroundColor: "var(--card-button)",
                          color: "var(--white)",
                        }}
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </Animated.div>
        </div>
      </section>
    </>
  );
}

export default Contact;