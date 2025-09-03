import React from "react";
import { motion } from "framer-motion";
import {
  IoPeopleOutline,      // Right people drive success
  IoPersonAddOutline,   // Connect skilled professionals
  IoCubeOutline,        // Tailored recruitment & staffing
  IoRocketSharp,        // Unlock full potential & results
} from "react-icons/io5";
import "../styles/ServicenowServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import ServicenowServicesImage1 from "../assets/services/ServicenowServicesImage1.svg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

/* ===== Framer Motion variants ===== */
const fadeDown = {
  hidden: { opacity: 0, y: -40, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const containerStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const listStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const listItem = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

function ServicenowServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="servicenow-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="servicenow-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="servicenow-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="servicenow-hero-eyebrow mt-5">ServiceNow</p>
                <h1 className="servicenow-hero-title mb-5">
                  Helping businesses work smarter with ServiceNow expertise
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="servicenow-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="servicenow-background-overlay"></div>

        <div className="container position-relative">
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: staffing content (top -> bottom) */}
            <motion.div className="col-md-6 servicenow-content-left" variants={fadeDown}>
              <h3 className="servicenow-subheading mt-5">
                How Silmun Powers ServiceNow Success
              </h3>

              <motion.ul className="bullet-list" variants={listStagger}>
                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoPeopleOutline /></div>
                  <div className="bullet-content">
                    <h4>People Drive Success</h4>
                    <p>
                      At Silmun, we understand that the success of ServiceNow implementations
                      depends on the right people driving the process.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoPersonAddOutline /></div>
                  <div className="bullet-content">
                    <h4>Skilled ServiceNow Professionals</h4>
                    <p>
                      That’s why we specialize in connecting businesses with highly skilled
                      ServiceNow professionals who bring both technical expertise and industry knowledge.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCubeOutline /></div>
                  <div className="bullet-content">
                    <h4>Tailored Recruitment & Staffing</h4>
                    <p>
                      Through our tailored recruitment and staffing solutions, we ensure organizations
                      have the right talent to design, deploy, and optimize ServiceNow platforms with confidence.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoRocketSharp /></div>
                  <div className="bullet-content">
                    <h4>Speed, Precision, and Scale</h4>
                    <p>
                      By blending speed, precision, and scalability, Silmun helps businesses unlock
                      the full potential of ServiceNow—delivering seamless workflows, stronger collaboration,
                      and measurable results.
                    </p>
                  </div>
                </motion.li>
              </motion.ul>
            </motion.div>

            {/* RIGHT: image (bottom -> top) */}
            <motion.div className="col-md-6 servicenow-img-col" variants={fadeUp}>
              <div className="servicenow-image-wrap">
                <img
                  src={ServicenowServicesImage1}
                  alt="ServiceNow Services"
                  className="servicenow-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default ServicenowServices;
