import React from "react";
import { Link } from "react-router-dom";
import { useSpring, animated as Animated } from "react-spring";
import "../styles/About.css";

// Local images
import AboutFirstSection from "../assets/about/abouthero.png";
import AboutFirstSectionNew from "../assets/about/aboutfirstsection.svg";
import SecondSectionImage1 from "../assets/about/secondsectionImage1.svg";
import SecondSectionImage2 from "../assets/about/secondsectionImage2.svg";
import FourthSectionImage from "../assets/about/sixsectionImage.svg";

function About() {
  // First section animations
  const firstSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 200,
  });

  // Animation for the second section
  const firstSectionSpringNew = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 400,
  });

  // Animation for the third section
  const secondSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 600,
  });

  // Animation for the fourth section
  const fourthSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 1000,
  });

  return (
    <>
      {/* FIRST SECTION */}
      <section className="section section--first">
        <div
          className="first__background"
          style={{ backgroundImage: `url(${AboutFirstSection})` }}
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
                About Us
              </h1>
              <p className="first__subtitle" style={{ color: "#FFFFFF" }}>
                Silmun is a trusted recruitment agency specializing in
                Salesforce, ServiceNow, AI, and DevOps talent acquisition. With
                a focus on precision and excellence, we help businesses scale by
                providing the right professionals to meet their technological
                and operational needs.
              </p>
              <div className="first__actions">
                <Link to="/about" className="btn btn--outline">
                  Read More
                </Link>
              </div>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION */}
      <section className="section section--about-first">
        <div className="container">
          <div className="row align-items-center gx-4 mt-5">
            <Animated.div
              style={firstSectionSpringNew}
              className="col-md-6 about-first__col--content order-md-1 order-1"
            >
              <h3 className="about-first__subheading">About Us</h3>
              <h1 className="about-first__title">
                Connecting businesses with exceptional talent to drive success.
              </h1>
              <div className="about-first__image-container d-md-none">
                <img
                  src={AboutFirstSectionNew}
                  alt="About First Section"
                  className="about-first__image"
                />
              </div>
              <div className="about-first__content">
                <ul className="about-first__list">
                  <li className="about-first__list-item">
                    Round-the-Clock Global Support
                  </li>
                  <li className="about-first__list-item">
                    Exceptional Placement Success
                  </li>
                  <li className="about-first__list-item">
                    Extensive Talent Network
                  </li>
                  <li className="about-first__list-item">
                    Accelerated Hiring Process
                  </li>
                  <li className="about-first__list-item">
                    Established Presence on Leading Platforms
                  </li>
                </ul>
              </div>
            </Animated.div>
            <div className="col-md-6 about-first__col--image order-md-2 order-2 d-none d-md-block">
              <img
                src={AboutFirstSectionNew}
                alt="About First Section"
                className="about-first__image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* THIRD SECTION */}
      <section className="section section--about-second">
        <div className="container">
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <Animated.div
              style={secondSectionSpring}
              className="col-md-6 about-second__col--content order-md-1 order-1"
            >
              <h2 className="about-second__title">Mission</h2>
              <p className="about-second__description">
                Silmun is focused on providing exceptional recruitment solutions
                that drive business success. We specialize in sourcing top-tier
                talent in Salesforce, ServiceNow, AI, and DevOps, empowering
                organizations with the expertise needed to driving innovation,
                efficiency, and sustained growth.
              </p>
            </Animated.div>
            <div className="col-md-6 about-second__col--image order-md-2 order-2">
              <img
                src={SecondSectionImage1}
                alt="Second Section Image 1"
                className="about-second__image"
              />
            </div>
          </div>
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <div className="col-md-6 about-second__col--image order-md-1 order-2">
              <img
                src={SecondSectionImage2}
                alt="Second Section Image 2"
                className="about-second__image"
              />
            </div>
            <Animated.div
              style={secondSectionSpring}
              className="col-md-6 about-second__col--content order-md-2 order-1"
            >
              <h2 className="about-second__title">Vision</h2>
              <p className="about-second__description">
                At Silmun, our vision is to be the leading recruitment agency
                that shapes the future of business by connecting organizations
                with exceptional talent across emerging technology sectors. We
                aim to build a dynamic network of highly skilled professionals
                in Salesforce, ServiceNow, AI, and DevOps, empowering businesses
                to drive innovation and achieve operational excellence.
              </p>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* FOURTH SECTION */}
      <section className="section section--about-fourth">
        <div className="container">
          <div className="row align-items-end gx-5 mt-5 mb-5">
            <Animated.div
              style={fourthSectionSpring}
              className="col-md-6 about-fourth__col--image order-md-1 order-2"
            >
              <img
                src={FourthSectionImage}
                alt="Fourth Section Image"
                className="about-fourth__image"
              />
              <div className="about-fourth__overlap-row">
                <p className="about-fourth__overlap-description">
                  Enabling businesses with elite talent to drive innovation,
                  optimize operations, and secure long-term growth and success.
                </p>
              </div>
            </Animated.div>
            <Animated.div
              style={fourthSectionSpring}
              className="col-md-6 about-fourth__col--content order-md-2 order-1"
            >
              <div className="about-fourth__content">
                <h3 className="about-fourth__subheading">Why Choose Us</h3>
                <h1 className="about-fourth__title">
                  Precision in Talent, Excellence in Innovation.
                </h1>
                <p className="about-fourth__description">
                  Silmun provides tailored recruitment solutions, connecting
                  businesses with top professionals in Salesforce, ServiceNow,
                  AI, DevOps, and software development. Our strategic approach
                  ensures access to the right talent, driving innovation and
                  operational excellence to support long-term growth.
                </p>
              </div>
            </Animated.div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;