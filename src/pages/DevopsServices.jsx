import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useAnimation } from "framer-motion";
import {
  IoArrowBack,
  IoCodeSlashOutline,
  IoGitMergeOutline,
  IoConstructOutline,
  IoPeopleOutline,
  IoStarOutline,
  IoPersonAddOutline,
  IoCubeOutline,
  IoRocketSharp,
} from "react-icons/io5";
import "../styles/DevopsServices.css";
import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import DevopsServicesImage1 from "../assets/services/DevopsServicesImage1.svg";
import DevopsServicesImage2 from "../assets/services/DevopsServicesImage2.svg";

function DevopsServices() {
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, {
    once: false,
    margin: "-100px",
  });
  const sectionControls = useAnimation();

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

  const leftToRight = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const rightToLeft = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  useEffect(() => {
    if (sectionInView) {
      sectionControls.start("visible");
    } else {
      sectionControls.start("hidden");
    }
  }, [sectionInView, sectionControls]);

  return (
    <section
      className="devops-section"
      ref={sectionRef}
      style={{ backgroundImage: `url(${BackgroundImage})` }}
    >
      <div className="devops-background-overlay"></div>
      <div className="container position-relative">
        <div className="row">
          <div className="col-12">
            <Link to="/services" className="devops-back-button">
              <IoArrowBack />
            </Link>
          </div>
        </div>
        <div className="row justify-content-center">
          <motion.h1
            className="devops-heading text-center"
            variants={topToBottom}
            initial="hidden"
            animate={sectionControls}
          >
            DevOps Services
          </motion.h1>
          <motion.hr
            className="pulse-hr mx-auto"
            variants={bottomToTop}
            initial="hidden"
            animate={sectionControls}
          />
        </div>
        <motion.div
          className="row justify-content-center mt-5 mb-5 align-items-stretch"
          initial="hidden"
          animate={sectionControls}
        >
          <motion.div
            className="col-md-6 devops-content-left"
            variants={leftToRight}
          >
            <h3 className="devops-subheading mt-5">What Is DevOps?</h3>
            <ul className="bullet-list">
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoCodeSlashOutline />
                </div>
                <div className="bullet-content">
                  <h4>Cultural Foundation</h4>
                  <p>
                    DevOps is a culture that unites development and operations
                    teams for faster, more reliable software delivery.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoGitMergeOutline />
                </div>
                <div className="bullet-content">
                  <h4>Automation & Integration</h4>
                  <p>
                    Combines automation and continuous integration to streamline
                    development and deployment processes.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoConstructOutline />
                </div>
                <div className="bullet-content">
                  <h4>Efficiency & Quality</h4>
                  <p>
                    Enables rapid product releases while maintaining high quality
                    and system stability.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoPeopleOutline />
                </div>
                <div className="bullet-content">
                  <h4>Skilled Professionals</h4>
                  <p>
                    Relies on experts who excel in technology and collaboration to
                    drive continuous innovation.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div
            className="col-md-6 devops-content-right"
            variants={rightToLeft}
          >
            <img
              src={DevopsServicesImage1}
              alt="DevOps Services Illustration"
              className="devops-image img-fluid"
            />
          </motion.div>
        </motion.div>
        <motion.div
          className="row justify-content-center mt-5 mb-5 align-items-stretch"
          initial="hidden"
          animate={sectionControls}
        >
          <motion.div
            className="col-md-6 devops-content-left order-md-2 order-1"
            variants={leftToRight}
          >
            <h3 className="devops-subheading mt-5">Silmun’s Role in DevOps</h3>
            <ul className="bullet-list">
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoStarOutline />
                </div>
                <div className="bullet-content">
                  <h4>Talent Delivery</h4>
                  <p>
                    Connects businesses with DevOps engineers, cloud architects,
                    CI/CD specialists, and automation experts.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoPersonAddOutline />
                </div>
                <div className="bullet-content">
                  <h4>Flexible Solutions</h4>
                  <p>
                    Offers tailored staffing for permanent hires, contract roles,
                    or dedicated project teams.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoCubeOutline />
                </div>
                <div className="bullet-content">
                  <h4>End-to-End Support</h4>
                  <p>
                    Provides talent to build pipelines, manage cloud
                    infrastructure, and scale operations.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoRocketSharp />
                </div>
                <div className="bullet-content">
                  <h4>Driving Innovation</h4>
                  <p>
                    Ensures seamless DevOps adoption for efficiency and long-term
                    success across the U.S.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div
            className="col-md-6 devops-content-right order-md-1 order-2"
            variants={rightToLeft}
          >
            <img
              src={DevopsServicesImage2}
              alt="Silmun DevOps Support Illustration"
              className="devops-image img-fluid"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default DevopsServices;