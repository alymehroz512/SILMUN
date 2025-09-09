import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useAnimation } from "framer-motion";
import "../styles/Services.css";
import HeroBackgroundImage from "../assets/services/serviceshero.png";
import ThirdSectionBackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import AIIcon from "../assets/services/CardIcon1.svg";
import DevOpsIcon from "../assets/services/CardIcon2.svg";
import SalesforceIcon from "../assets/services/CardIcon3.svg";
import ServiceNowIcon from "../assets/services/CardIcon4.svg";
import MERNIcon from "../assets/services/CardIcon5.svg";
import UIUXIcon from "../assets/services/CardIcon6.svg";
import DotNetIcon from "../assets/services/CardIcon7.svg";
import ECommerceIcon from "../assets/services/CardIcon8.svg";

function Services() {
  // Refs and animation controls for hero section
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: false, margin: "-20% 0px" });
  const heroControls = useAnimation();

  // Refs and animation controls for fourth section
  const fourthSectionRef = useRef(null);
  const fourthSectionInView = useInView(fourthSectionRef, { margin: "-100px" });
  const fourthSectionControls = useAnimation();

  // Animation variants for hero section
  const topToBottom = {
    hidden: { opacity: 0, y: -100, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const bottomToTop = {
    hidden: { opacity: 0, y: 100, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // Animation variants for fourth section
  const fourthSectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // Animation variants for cards
  const cardVariantsLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut", delay: i * 0.2 },
    }),
  };
  const cardVariantsRight = {
    hidden: { opacity: 0, x: 100 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut", delay: i * 0.2 },
    }),
  };

  // Control hero section animation
  useEffect(() => {
    if (heroInView) {
      heroControls.start("visible");
    } else {
      heroControls.start("hidden");
    }
  }, [heroInView, heroControls]);

  // Control fourth section animation
  useEffect(() => {
    if (fourthSectionInView) {
      fourthSectionControls.start("visible");
    } else {
      fourthSectionControls.start("hidden");
    }
  }, [fourthSectionInView, fourthSectionControls]);

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="section section--hero"
        style={{ backgroundImage: `url(${HeroBackgroundImage})` }}
        ref={heroRef}
      >
        <div className="container hero">
          <motion.div
            className="row justify-content-start hero__row mt-5 mb-5"
            variants={topToBottom}
            initial="hidden"
            animate={heroControls}
          >
            <motion.div
              className="col-12 col-md-8 hero__col hero__col--content text-start"
              style={{marginTop: '5rem'}}
              variants={bottomToTop}
            >
              <motion.span
                className="hero__title text-uppercase"
                style={{ color: "#07FBFF", fontSize: "29px" }}
                variants={topToBottom}
              >
                Services
              </motion.span>
              <motion.h1
                className="hero__subtitle fw-light"
                style={{ color: "#fff", fontSize: "52px" }}
                variants={bottomToTop}
              >
                Smart solutions, Seamless delivery and Measurable impact
              </motion.h1>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CARDS SECTION */}
      <section
        className="services-section services-section--cards"
        ref={fourthSectionRef}
      >
        <div
          className="services-cards__background"
          style={{ backgroundImage: `url(${ThirdSectionBackgroundImage})` }}
        ></div>
        <div className="container">
          {/* NEW: Section heading + description (centered) */}
          <motion.div
            className="row justify-content-center"
            variants={fourthSectionVariants}
            initial="hidden"
            animate={fourthSectionControls}
          >
            <div className="col-12">
              <div className="services-intro text-center">
                <h2 className="services-intro__title">
                  Recruitment and Our Services
                </h2>
                <p className="services-intro__desc">
                  Our recruitment services deliver top-tier professionals across
                  key technology domains, driving innovation and operational
                  efficiency. We tailor our solutions to meet your unique needs,
                  ensuring seamless project execution and long-term success.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="row justify-content-center mt-4 mb-5"
            variants={fourthSectionVariants}
            initial="hidden"
            animate={fourthSectionControls}
          >
            <div className="col-12 position-relative">
              <div className="services-vertical-line"></div>

              {/* Card 1 - AI (Left) */}
              <motion.div
                className="services-card services-card--left"
                style={{ marginTop: "2rem", marginBottom: "2rem" }}
                custom={0}
                initial="hidden"
                whileInView="visible"
                variants={cardVariantsLeft}
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="services-card__content">
                  <div className="services-card__header">
                    <div className="services-card__icon-heading">
                      <img
                        src={AIIcon}
                        alt="AI Icon"
                        className="services-card__icon"
                      />
                      <h3 className="services-card__subheading">AI / ML</h3>
                    </div>
                    <h2 className="services-card__number">01</h2>
                  </div>
                  <p className="services-card__desc">
                    AI and ML technologies empower businesses to harness data
                    for predictive insights, automation, and intelligent
                    decision-making, optimizing processes and driving innovation
                    across industries.
                  </p>
                  <Link
                    to="/services/ai-services"
                    className="services-card__btn"
                  >
                    Read More
                  </Link>
                </div>
              </motion.div>

              {/* Card 2 - DevOps (Right) */}
              <motion.div
                className="services-card services-card--right"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
                custom={0}
                initial="hidden"
                whileInView="visible"
                variants={cardVariantsRight}
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="services-card__content">
                  <div className="services-card__header">
                    <div className="services-card__icon-heading">
                      <img
                        src={DevOpsIcon}
                        alt="DevOps Icon"
                        className="services-card__icon"
                      />
                      <h3 className="services-card__subheading">DevOps</h3>
                    </div>
                    <h2 className="services-card__number">02</h2>
                  </div>
                  <p className="services-card__desc">
                    DevOps integrates development and IT operations to
                    accelerate software delivery through CI/CD pipelines,
                    infrastructure automation, and continuous monitoring,
                    improving efficiency and collaboration.
                  </p>
                  <Link
                    to="/services/devops-services"
                    className="services-card__btn"
                  >
                    Read More
                  </Link>
                </div>
              </motion.div>

              {/* Card 3 - Salesforce (Left) */}
              <motion.div
                className="services-card services-card--left"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
                custom={1}
                initial="hidden"
                whileInView="visible"
                variants={cardVariantsLeft}
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="services-card__content">
                  <div className="services-card__header">
                    <div className="services-card__icon-heading">
                      <img
                        src={SalesforceIcon}
                        alt="Salesforce Icon"
                        className="services-card__icon"
                      />
                      <h3 className="services-card__subheading">Salesforce</h3>
                    </div>
                    <h2 className="services-card__number">03</h2>
                  </div>
                  <p className="services-card__desc">
                    Salesforce is a CRM platform that integrates sales, service,
                    and marketing tools, enabling businesses to optimize
                    customer engagement, automate processes, and drive growth
                    through actionable insights.
                  </p>
                  <Link
                    to="/services/salesforce-services"
                    className="services-card__btn"
                  >
                    Read More
                  </Link>
                </div>
              </motion.div>

              {/* Card 4 - ServiceNow (Right) */}
              <motion.div
                className="services-card services-card--right"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
                custom={1}
                initial="hidden"
                whileInView="visible"
                variants={cardVariantsRight}
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="services-card__content">
                  <div className="services-card__header">
                    <div className="services-card__icon-heading">
                      <img
                        src={ServiceNowIcon}
                        alt="ServiceNow Icon"
                        className="services-card__icon"
                      />
                      <h3 className="services-card__subheading">ServiceNow</h3>
                    </div>
                    <h2 className="services-card__number">04</h2>
                  </div>
                  <p className="services-card__desc">
                    ServiceNow streamlines IT service management (ITSM) and
                    operations (ITOM) with automation, offering solutions for
                    incident management, workflow optimization, and custom
                    application development to enhance enterprise efficiency.
                  </p>
                  <Link
                    to="/services/servicenow-services"
                    className="services-card__btn"
                  >
                    Read More
                  </Link>
                </div>
              </motion.div>

              {/* Card 5 - MERN Stack (Left) */}
              <motion.div
                className="services-card services-card--left"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
                custom={2}
                initial="hidden"
                whileInView="visible"
                variants={cardVariantsLeft}
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="services-card__content">
                  <div className="services-card__header">
                    <div className="services-card__icon-heading">
                      <img
                        src={MERNIcon}
                        alt="MERN Stack Icon"
                        className="services-card__icon"
                      />
                      <h3 className="services-card__subheading">MERN Stack</h3>
                    </div>
                    <h2 className="services-card__number">05</h2>
                  </div>
                  <p className="services-card__desc">
                    Comprehensive MERN stack development leveraging MongoDB,
                    Express, React, and Node.js to build dynamic, full-stack
                    applications. These solutions are designed for scalability
                    and real-time performance, offering flexibility and high
                    efficiency. Every project is executed with modern web
                    standards in mind for robust and long-term viability.
                  </p>
                  <Link
                    to="/services/stack-services"
                    className="services-card__btn"
                  >
                    Read More
                  </Link>
                </div>
              </motion.div>

              {/* Card 6 - UI/UX (Right) */}
              <motion.div
                className="services-card services-card--right"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
                custom={2}
                initial="hidden"
                whileInView="visible"
                variants={cardVariantsRight}
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="services-card__content">
                  <div className="services-card__header">
                    <div className="services-card__icon-heading">
                      <img
                        src={UIUXIcon}
                        alt="UI/UX Icon"
                        className="services-card__icon"
                      />
                      <h3 className="services-card__subheading">UI / UX</h3>
                    </div>
                    <h2 className="services-card__number">06</h2>
                  </div>
                  <p className="services-card__desc">
                    Our UI/UX services create intuitive, user-centric designs
                    that enhance usability and engagement. We combine aesthetics
                    with functionality to deliver seamless, responsive
                    experiences aligned with your business goals.
                  </p>
                  <Link
                    to="/services/uiux-services"
                    className="services-card__btn"
                  >
                    Read More
                  </Link>
                </div>
              </motion.div>

              {/* Card 7 - .NET Development (Left) */}
              <motion.div
                className="services-card services-card--left"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
                custom={3}
                initial="hidden"
                whileInView="visible"
                variants={cardVariantsLeft}
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="services-card__content">
                  <div className="services-card__header">
                    <div className="services-card__icon-heading">
                      <img
                        src={DotNetIcon}
                        alt=".NET Icon"
                        className="services-card__icon"
                      />
                      <h3 className="services-card__subheading">
                        .NET Development
                      </h3>
                    </div>
                    <h2 className="services-card__number">07</h2>
                  </div>
                  <p className="services-card__desc">
                    .NET-based application development tailored to meet
                    enterprise-level requirements with secure, high-performance
                    solutions. The power of the .NET framework is utilized to
                    deliver scalable, efficient applications that support
                    complex business operations. These applications are designed
                    for both reliability and flexibility to adapt to evolving
                    business needs.
                  </p>
                  <Link
                    to="/services/netdev-services"
                    className="services-card__btn"
                  >
                    Read More
                  </Link>
                </div>
              </motion.div>

              {/* Card 8 - E-Commerce (Right) */}
              <motion.div
                className="services-card services-card--right"
                style={{ marginTop: "6rem", marginBottom: "8rem" }}
                custom={3}
                initial="hidden"
                whileInView="visible"
                variants={cardVariantsRight}
                viewport={{ once: false, margin: "-50px" }}
              >
                <div className="services-card__content">
                  <div className="services-card__header">
                    <div className="services-card__icon-heading">
                      <img
                        src={ECommerceIcon}
                        alt="E-Commerce Icon"
                        className="services-card__icon"
                      />
                      <h3 className="services-card__subheading">E-Commerce</h3>
                    </div>
                    <h2 className="services-card__number">08</h2>
                  </div>
                  <p className="services-card__desc">
                    Design solutions focused on creating user interfaces and
                    experiences that are intuitive, responsive, and visually
                    appealing. The process prioritizes usability, engagement,
                    and functionality, ensuring that digital products not only
                    meet user expectations but also drive conversion and enhance
                    brand consistency.
                  </p>
                  <Link
                    to="/services/ecom-services"
                    className="services-card__btn"
                  >
                    Read More
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Services;
