import React from "react";
import { motion } from "framer-motion";
import {
  IoPeopleOutline,      // Skilled .NET professionals
  IoCubeOutline,        // Flexible staffing
  IoCodeSlashOutline,   // Design & development
  IoGitMergeOutline,    // Integration & testing
  IoRocketSharp,        // End-to-end optimization
} from "react-icons/io5";
import "../styles/NetDevServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import NetDevServicesImage1 from "../assets/services/NetDevServicesImage.jpg";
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

function NetDevServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="netdev-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="netdev-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="netdev-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="netdev-hero-eyebrow mt-5">.NET Development</p>
                <h1 className="netdev-hero-title mb-5">
                  Build secure, high-performance applications with .NET expertise
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="netdev-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="netdev-background-overlay"></div>

        <div className="container position-relative">
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: staffing-focused content (top -> bottom) */}
            <motion.div className="col-md-6 netdev-content-left" variants={fadeDown}>
              <h3 className="netdev-subheading mt-5">
                How Silmun Drives .NET Success
              </h3>

              <motion.ul className="bullet-list" variants={listStagger}>
                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoPeopleOutline /></div>
                  <div className="bullet-content">
                    <h4>Skilled .NET Professionals</h4>
                    <p>
                      At Silmun, we connect businesses with highly skilled .NET talent—
                      developers, architects, and full-stack engineers—who bring deep
                      expertise and measurable value to every project.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCubeOutline /></div>
                  <div className="bullet-content">
                    <h4>Flexible Staffing</h4>
                    <p>
                      Whether you need permanent hires, contract developers, or a
                      dedicated project team, our staffing solutions flex to your
                      specific goals, timeline, and budget.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCodeSlashOutline /></div>
                  <div className="bullet-content">
                    <h4>Application Design & Development</h4>
                    <p>
                      We supply specialists who accelerate every stage of build—
                      from solution architecture and frontend/back-end development
                      to performance and security best practices.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoGitMergeOutline /></div>
                  <div className="bullet-content">
                    <h4>Integration & Testing</h4>
                    <p>
                      Proven expertise in systems integration, API development,
                      automated testing, and quality gates to ensure reliable,
                      production-ready releases.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoRocketSharp /></div>
                  <div className="bullet-content">
                    <h4>End-to-End Support & Optimization</h4>
                    <p>
                      Beyond placement, we strengthen your .NET journey long term—
                      covering deployment, monitoring, and ongoing optimization to
                      keep your apps resilient and cost-efficient.
                    </p>
                  </div>
                </motion.li>
              </motion.ul>
            </motion.div>

            {/* RIGHT: image (bottom -> top) */}
            <motion.div className="col-md-6 netdev-img-col" variants={fadeUp}>
              <div className="netdev-image-wrap">
                <img
                  src={NetDevServicesImage1}
                  alt=".NET Development Services"
                  className="netdev-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default NetDevServices;
