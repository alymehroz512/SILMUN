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
import "../styles/SalesforceServices.css";
import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import SalesforceServicesImage1 from "../assets/services/SalesforceServicesImage1.svg";
import SalesforceServicesImage2 from "../assets/services/SalesforceServicesImage2.svg";

function SalesforceServices() {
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
      className="salesforce-section"
      ref={sectionRef}
      style={{ backgroundImage: `url(${BackgroundImage})` }}
    >
      <div className="salesforce-background-overlay"></div>
      <div className="container position-relative">
        <div className="row">
          <div className="col-12">
            <Link to="/services" className="salesforce-back-button">
              <IoArrowBack />
            </Link>
          </div>
        </div>
        <div className="row justify-content-center">
          <motion.h1
            className="salesforce-heading text-center"
            variants={topToBottom}
            initial="hidden"
            animate={sectionControls}
          >
            Salesforce Services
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
            className="col-md-6 salesforce-content-left"
            variants={leftToRight}
          >
            <h3 className="salesforce-subheading mt-5">What Is Salesforce?</h3>
            <ul className="bullet-list">
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoCodeSlashOutline />
                </div>
                <div className="bullet-content">
                  <h4>Unified CRM Platform</h4>
                  <p>
                    Salesforce is the leading CRM platform that connects
                    businesses with customers for stronger relationships.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoGitMergeOutline />
                </div>
                <div className="bullet-content">
                  <h4>Comprehensive Tools</h4>
                  <p>
                    Integrates sales, marketing, service, and analytics to
                    streamline operations.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoConstructOutline />
                </div>
                <div className="bullet-content">
                  <h4>Data-Driven Decisions</h4>
                  <p>
                    Empowers organizations with insights for smarter operations
                    and growth.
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
                    Relies on experts to design, implement, and optimize
                    Salesforce for success.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div
            className="col-md-6 salesforce-content-right"
            variants={rightToLeft}
          >
            <img
              src={SalesforceServicesImage1}
              alt="Salesforce Services Illustration"
              className="salesforce-image img-fluid"
            />
          </motion.div>
        </motion.div>
        <motion.div
          className="row justify-content-center mt-5 mb-5 align-items-stretch"
          initial="hidden"
          animate={sectionControls}
        >
          <motion.div
            className="col-md-6 salesforce-content-left order-md-2 order-1"
            variants={leftToRight}
          >
            <h3 className="salesforce-subheading mt-5">
              Silmun’s Role in Salesforce
            </h3>
            <ul className="bullet-list">
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoStarOutline />
                </div>
                <div className="bullet-content">
                  <h4>Certified Talent</h4>
                  <p>
                    Connects businesses with Salesforce administrators,
                    developers, and consultants.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoPersonAddOutline />
                </div>
                <div className="bullet-content">
                  <h4>Flexible Staffing</h4>
                  <p>
                    Offers permanent hires, contract specialists, or teams for
                    Salesforce rollouts.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoCubeOutline />
                </div>
                <div className="bullet-content">
                  <h4>Comprehensive Support</h4>
                  <p>
                    Supports setup, customization, integration, and automation
                    for Salesforce.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoRocketSharp />
                </div>
                <div className="bullet-content">
                  <h4>Long-Term Optimization</h4>
                  <p>
                    Ensures sustained success with expert Salesforce solutions
                    across the U.S.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div
            className="col-md-6 salesforce-content-right order-md-1 order-2"
            variants={rightToLeft}
          >
            <img
              src={SalesforceServicesImage2}
              alt="Silmun Salesforce Support Illustration"
              className="salesforce-image img-fluid"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default SalesforceServices;