import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import "../styles/About.css";

// Local images
import AboutHeroImage from '../assets/about/abouthero.png';
import AboutFirstSectionNew from "../assets/about/aboutfirstsection.svg";
import SecondSectionImage1 from "../assets/about/secondsectionImage1.svg";
import SecondSectionImage2 from "../assets/about/secondsectionImage2.svg";
import FourthSectionImage from "../assets/about/sixsectionImage.svg";

function About() {
  // Framer Motion animation variants
  const topToBottom = {
    hidden: { opacity: 0, y: -100, filter: "blur(5px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  const bottomToTop = {
    hidden: { opacity: 0, y: 100, filter: "blur(5px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  // Refs for in-view detection
  const heroRef = useRef(null);
  const firstSectionRef = useRef(null);
  const secondSectionRef = useRef(null);
  const fourthSectionRef = useRef(null);

  // Adjusted margin to ensure sections animate only when fully in view
  const heroInView = useInView(heroRef, { once: false, margin: "-20% 0px" });
  const firstSectionInView = useInView(firstSectionRef, { once: false, margin: "-20% 0px" });
  const secondSectionInView = useInView(secondSectionRef, { once: false, margin: "-20% 0px" });
  const fourthSectionInView = useInView(fourthSectionRef, { once: false, margin: "-20% 0px" });

  return (
    <>
      {/* HERO SECTION */}
      <motion.section
        className="section section--hero"
        style={{ backgroundImage: `url(${AboutHeroImage})` }}
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={topToBottom}
      >
        <div className="container hero">
          <motion.div
            className="row justify-content-start hero__row mt-5 mb-5"
            variants={topToBottom}
          >
            <motion.div
              className="col-12 col-md-12 hero__col hero__col--content text-start"
              variants={bottomToTop}
            >
              <motion.h1
                className="hero__title text-capitalize"
                style={{ color: '#07FBFF' }}
                variants={topToBottom}
              >
                about us
              </motion.h1>
              <motion.p
                className="hero__subtitle w-75"
                style={{ color: '#FFFFFF' }}
                variants={bottomToTop}
              >
                Being a software service provider, Silmun is a trusted recruitment agency specializing in Salesforce, ServiceNow, AI, and DevOps talent acquisition. With a focus on precision and excellence, we help businesses scale by providing the right professionals to meet their technological and operational needs.
              </motion.p>
              {/* <motion.div className="hero__actions" variants={bottomToTop}>
                <Link to="#" className="btn btn--outline">
                  Read More
                </Link>
              </motion.div> */}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* SECOND SECTION */}
      <motion.section
        className="section section--about-first"
        ref={firstSectionRef}
        initial="hidden"
        animate={firstSectionInView ? "visible" : "hidden"}
        variants={topToBottom}
      >
        <div className="container">
          <div className="row align-items-center gx-4 mt-5">
            <motion.div
              className="col-md-6 about-first__col--content order-md-1 order-1"
              variants={bottomToTop}
            >
              <motion.h3
                className="about-first__subheading"
                variants={topToBottom}
              >
                About Us
              </motion.h3>
              <motion.h1
                className="about-first__title"
                variants={topToBottom}
              >
                Connecting businesses with exceptional talent to drive success.
              </motion.h1>
              <div className="about-first__image-container d-md-none">
                <motion.img
                  src={AboutFirstSectionNew}
                  alt="About First Section"
                  className="about-first__image"
                  variants={bottomToTop}
                />
              </div>
              <motion.div
                className="about-first__content"
                variants={bottomToTop}
              >
                <ul className="about-first__list">
                  {[
                    "24/7 Global Support",
                    "Exceptional Placement Success",
                    "Extensive Talent Network",
                    "Accelerated Hiring Process",
                    "Established Presence on Leading Platforms",
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      className="about-first__list-item"
                      variants={bottomToTop}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
            <motion.div
              className="col-md-6 about-first__col--image order-md-2 order-2 d-none d-md-block"
              variants={bottomToTop}
            >
              <motion.img
                src={AboutFirstSectionNew}
                alt="About First Section"
                className="about-first__image"
                variants={bottomToTop}
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* THIRD SECTION */}
      <motion.section
        className="section section--about-second"
        ref={secondSectionRef}
        initial="hidden"
        animate={secondSectionInView ? "visible" : "hidden"}
        variants={topToBottom}
      >
        <div className="container">
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-second__col--content order-md-1 order-1"
              variants={bottomToTop}
            >
              <motion.h2
                className="about-second__title"
                variants={topToBottom}
              >
                Mission
              </motion.h2>
              <motion.p
                className="about-second__description"
                variants={bottomToTop}
              >
                Silmun is focused on providing exceptional recruitment solutions
                that drive business success. We specialize in sourcing top-tier
                talent in Salesforce, ServiceNow, AI, and DevOps, empowering
                organizations with the expertise needed to driving innovation,
                efficiency, and sustained growth.
              </motion.p>
            </motion.div>
            <motion.div
              className="col-md-6 about-second__col--image order-md-2 order-2"
              variants={bottomToTop}
            >
              <motion.img
                src={SecondSectionImage1}
                alt="Second Section Image 1"
                className="about-second__image"
                variants={bottomToTop}
              />
            </motion.div>
          </div>
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-second__col--image order-md-1 order-2"
              variants={bottomToTop}
            >
              <motion.img
                src={SecondSectionImage2}
                alt="Second Section Image 2"
                className="about-second__image"
                variants={bottomToTop}
              />
            </motion.div>
            <motion.div
              className="col-md-6 about-second__col--content order-md-2 order-1"
              variants={bottomToTop}
            >
              <motion.h2
                className="about-second__title"
                variants={topToBottom}
              >
                Vision
              </motion.h2>
              <motion.p
                className="about-second__description"
                variants={bottomToTop}
              >
                At Silmun, our vision is to be the leading recruitment agency
                that shapes the future of business by connecting organizations
                with exceptional talent across emerging technology sectors. We
                aim to build a dynamic network of highly skilled professionals
                in Salesforce, ServiceNow, AI, and DevOps, empowering businesses
                to drive innovation and achieve operational excellence.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* FOURTH SECTION */}
      <motion.section
        className="section section--about-fourth"
        ref={fourthSectionRef}
        initial="hidden"
        animate={fourthSectionInView ? "visible" : "hidden"}
        variants={topToBottom}
      >
        <div className="container">
          <div className="row align-items-end gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-fourth__col--image order-md-1 order-2"
              variants={bottomToTop}
            >
              <motion.img
                src={FourthSectionImage}
                alt="Fourth Section Image"
                className="about-fourth__image"
                variants={bottomToTop}
              />
              <motion.div
                className="about-fourth__overlap-row"
                variants={bottomToTop}
              >
                <motion.p
                  className="about-fourth__overlap-description"
                  variants={bottomToTop}
                >
                  Enabling businesses with elite talent to drive innovation,
                  optimize operations, and secure long-term growth and success.
                </motion.p>
              </motion.div>
            </motion.div>
            <motion.div
              className="col-md-6 about-fourth__col--content order-md-2 order-1"
              variants={bottomToTop}
            >
              <motion.div
                className="about-fourth__content"
                variants={bottomToTop}
              >
                <motion.h3
                  className="about-fourth__subheading"
                  variants={topToBottom}
                >
                  Our Exceptional Strengths
                </motion.h3>
                <motion.h1
                  className="about-fourth__title"
                  variants={topToBottom}
                >
                  Precision in Talent, Excellence in Innovation.
                </motion.h1>
                <motion.p
                  className="about-fourth__description"
                  variants={bottomToTop}
                >
                  Silmun provides tailored recruitment solutions, connecting
                  businesses with top professionals in Salesforce, ServiceNow,
                  AI, DevOps, and software development. Our strategic approach
                  ensures access to the right talent, driving innovation and
                  operational excellence to support long-term growth.
                </motion.p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}

export default About;