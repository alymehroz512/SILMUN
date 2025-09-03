import React from "react";
import { motion } from "framer-motion";
import {
  IoRocketSharp,        // AI fuels growth & innovation
  IoSearchOutline,      // Analyze data & recognize patterns
  IoConstructOutline,   // Predictive analytics & automation
  IoPeopleOutline,      // Talent gap
  IoCubeOutline,        // Silmun steps in
} from "react-icons/io5";
import "../styles/UIUXServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import UIUXServicesImage1 from "../assets/services/UIUXServicesImage1.svg";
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

function UIUXServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="uiux-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="uiux-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="uiux-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="uiux-hero-eyebrow mt-5">UI/UX Design</p>
                <h1 className="uiux-hero-title mb-5">
                  Harnessing artificial intelligence to power real-world innovation
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="uiux-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="uiux-background-overlay"></div>

        <div className="container position-relative">
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: AI content (top -> bottom) */}
            <motion.div className="col-md-6 uiux-content-left" variants={fadeDown}>
              <h3 className="uiux-subheading mt-5">
                Artificial Intelligence — Why It Matters
              </h3>

              <motion.ul className="bullet-list" variants={listStagger}>
                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoRocketSharp /></div>
                  <div className="bullet-content">
                    <h4>AI Fuels Growth & Innovation</h4>
                    <p>
                      Artificial Intelligence (AI) is more than just technology—it’s a driving force
                      behind business growth and innovation.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoSearchOutline /></div>
                  <div className="bullet-content">
                    <h4>Smarter Decisions, Faster</h4>
                    <p>
                      By simulating human intelligence, AI enables systems to analyze data,
                      recognize patterns, and make smart decisions faster than ever before.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoConstructOutline /></div>
                  <div className="bullet-content">
                    <h4>From Predictions to Automation</h4>
                    <p>
                      From predictive analytics to intelligent automation, AI helps companies
                      across industries work smarter—not harder.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoPeopleOutline /></div>
                  <div className="bullet-content">
                    <h4>The Talent Gap</h4>
                    <p>
                      Many organizations are eager to adopt AI but struggle to find the right experts
                      to design, implement, and maintain AI-powered solutions.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCubeOutline /></div>
                  <div className="bullet-content">
                    <h4>Where Silmun Steps In</h4>
                    <p>
                      That’s where Silmun comes in—connecting you with the specialists who can
                      bring AI to life and drive real results.
                    </p>
                  </div>
                </motion.li>
              </motion.ul>
            </motion.div>

            {/* RIGHT: image (bottom -> top) */}
            <motion.div className="col-md-6 uiux-img-col" variants={fadeUp}>
              <div className="uiux-image-wrap">
                <img
                  src={UIUXServicesImage1}
                  alt="UI/UX Services"
                  className="uiux-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default UIUXServices;
