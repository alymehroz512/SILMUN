import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useAnimation } from "framer-motion";
import {
  IoArrowBack,
  IoCogOutline,
  IoBarChartOutline,
  IoConstructOutline,
  IoPeopleOutline,
  IoStarOutline,
  IoSearchOutline,
  IoPersonAddOutline,
  IoCubeOutline,
  IoRocketSharp,
} from "react-icons/io5";
import "../styles/AIServices.css";
import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import AIServicesImage from "../assets/services/AIServicesImage1.svg";
import AIServicesImage2 from "../assets/services/AIServicesImage2.svg";

function AIServices() {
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
      className="ai-section"
      ref={sectionRef}
      style={{ backgroundImage: `url(${BackgroundImage})` , opacity: '1' }}
    >
      <div className="ai-background-overlay"></div>
      <div className="container position-relative">
        <div className="row">
          <div className="col-12">
            <Link to="/services" className="ai-back-button">
              <IoArrowBack />
            </Link>
          </div>
        </div>
        <div className="row justify-content-center">
          <motion.h1
            className="ai-heading text-center"
            variants={topToBottom}
            initial="hidden"
            animate={sectionControls}
          >
            AI Services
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
            className="col-md-6 ai-content-left"
            variants={leftToRight}
          >
            <h3 className="ai-subheading mt-5">What Is AI?</h3>
            <ul className="bullet-list">
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoCogOutline />
                </div>
                <div className="bullet-content">
                  <h4>Core Concept</h4>
                  <p>
                    Artificial Intelligence (AI) simulates human intelligence,
                    enabling systems to analyze data and make smart decisions.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoBarChartOutline />
                </div>
                <div className="bullet-content">
                  <h4>Business Impact</h4>
                  <p>
                    AI drives growth through predictive analytics and
                    intelligent automation, helping companies work smarter.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoConstructOutline />
                </div>
                <div className="bullet-content">
                  <h4>Implementation Challenge</h4>
                  <p>
                    Businesses often struggle to find experts for designing and
                    maintaining AI solutions.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoPeopleOutline />
                </div>
                <div className="bullet-content">
                  <h4>Silmun's Role</h4>
                  <p>
                    Silmun provides expert AI solutions to bridge the gap and
                    empower businesses.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div
            className="col-md-6 ai-content-right"
            variants={rightToLeft}
          >
            <img
              src={AIServicesImage}
              alt="AI Services Image"
              className="ai-image img-fluid"
            />
          </motion.div>
        </motion.div>
        <motion.div
          className="row justify-content-center mt-5 mb-5 align-items-stretch"
          initial="hidden"
          animate={sectionControls}
        >
          <motion.div
            className="col-md-6 ai-content-left order-md-2 order-1"
            variants={leftToRight}
          >
            <h3 className="ai-subheading mt-5">Silmun’s Role in AI</h3>
            <ul className="bullet-list">
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoStarOutline />
                </div>
                <div className="bullet-content">
                  <h4>Our Mission</h4>
                  <p>
                    At Silmun, we believe AI innovation starts with people.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoSearchOutline />
                </div>
                <div className="bullet-content">
                  <h4>Talent Connection</h4>
                  <p>
                    We connect organizations with the brightest minds in AI,
                    ensuring they don’t just adapt to the future—they help shape
                    it.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoPersonAddOutline />
                </div>
                <div className="bullet-content">
                  <h4>Expert Recruitment</h4>
                  <p>
                    We recruit experts across key domains such as data science,
                    machine learning, natural language processing, and computer
                    vision, delivering the talent that drives real results.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoCubeOutline />
                </div>
                <div className="bullet-content">
                  <h4>Flexible Staffing</h4>
                  <p>
                    With flexible staffing solutions—whether full-time hires,
                    contract specialists, or project-based teams—we align with
                    your goals and timelines.
                  </p>
                </div>
              </li>
              <li className="bullet-item">
                <div className="bullet-icon">
                  <IoRocketSharp />
                </div>
                <div className="bullet-content">
                  <h4>Comprehensive Support</h4>
                  <p>
                    From exploration to large-scale deployment, Silmun supports
                    every stage of AI adoption with skilled professionals who
                    ensure seamless integration and long-term success.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div
            className="col-md-6 ai-content-right order-md-1 order-2"
            variants={rightToLeft}
          >
            <img
              src={AIServicesImage2}
              alt="AI Services Image 2"
              className="ai-image img-fluid"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default AIServices;