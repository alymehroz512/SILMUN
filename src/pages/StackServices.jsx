import React from "react";
import { motion } from "framer-motion";
import {
  IoPeopleOutline,      // Skilled MERN developers
  IoCubeOutline,        // Flexible staffing options
  IoGitMergeOutline,    // Seamless team fit
  IoRocketSharp,        // End-to-end support
  IoCodeSlashOutline,   // From concept to optimization
} from "react-icons/io5";
import "../styles/StackServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import StackServicesImage1 from "../assets/services/StackServicesImage1.jpg";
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

function StackServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="stack-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="stack-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="stack-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="stack-hero-eyebrow mt-5">MERN Stack</p>
                <h1 className="stack-hero-title mb-5">
                  Turning business goals into seamless digital experiences powered by MERN
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="stack-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="stack-background-overlay"></div>

        <div className="container position-relative">
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: text (top -> bottom) */}
            <motion.div className="col-md-6 stack-content-left" variants={fadeDown}>
              <h3 className="stack-subheading mt-5">
                How Silmun Powers MERN Stack Success
              </h3>

              <motion.ul className="bullet-list" variants={listStagger}>
                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoPeopleOutline /></div>
                  <div className="bullet-content">
                    <h4>Skilled MERN Developers</h4>
                    <p>
                      At Silmun, we support MERN Stack success by connecting businesses with
                      highly skilled developers who can build everything from dynamic websites
                      to enterprise-grade platforms.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCubeOutline /></div>
                  <div className="bullet-content">
                    <h4>Flexible Staffing</h4>
                    <p>
                      Our staffing solutions are flexible and designed around your needs—whether
                      you require permanent hires, contract developers, or an entire dedicated team.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoGitMergeOutline /></div>
                  <div className="bullet-content">
                    <h4>Seamless Team Fit</h4>
                    <p>
                      We provide talent that fits seamlessly into your organization, aligning with
                      your culture, tools, and delivery practices.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoRocketSharp /></div>
                  <div className="bullet-content">
                    <h4>End-to-End Support</h4>
                    <p>
                      Beyond placement, we deliver end-to-end support, supplying professionals who
                      strengthen every stage of your digital journey.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCodeSlashOutline /></div>
                  <div className="bullet-content">
                    <h4>From Concept to Optimization</h4>
                    <p>
                      We cover the full lifecycle—from concept and design to development, deployment,
                      and ongoing optimization.
                    </p>
                  </div>
                </motion.li>
              </motion.ul>
            </motion.div>

            {/* RIGHT: image (bottom -> top) */}
            <motion.div className="col-md-6 stack-img-col" variants={fadeUp}>
              <div className="stack-image-wrap">
                <img
                  src={StackServicesImage1}
                  alt="MERN Stack Services"
                  className="stack-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default StackServices;
