import React from "react";
import { motion } from "framer-motion";
import {
  IoCodeSlashOutline,   // Pipelines / engineering work
  IoGitMergeOutline,    // CI/CD specialists
  IoPersonAddOutline,   // Right talent
  IoCubeOutline,        // Flexible staffing options
  IoRocketSharp,        // End-to-end support / scaling
} from "react-icons/io5";
import "../styles/DevopsServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import DevopsServicesImage1 from "../assets/services/DevopsServicesImage1.svg";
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

function DevopsServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="devops-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="devops-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="devops-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="devops-hero-eyebrow mt-5">DevOps</p>
                <h1 className="devops-hero-title mb-5">
                  Transforming operations through DevOps-driven innovation
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="devops-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="devops-background-overlay"></div>

        <div className="container position-relative">
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: text (top -> bottom) */}
            <motion.div className="col-md-6 devops-content-left" variants={fadeDown}>
              <h3 className="devops-subheading mt-5">
                How Silmun Drives DevOps Success
              </h3>

              <motion.ul className="bullet-list" variants={listStagger}>
                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoPersonAddOutline /></div>
                  <div className="bullet-content">
                    <h4>Right Talent & Real Impact</h4>
                    <p>
                      At Silmun, we support DevOps success by delivering the right
                      talent and flexible solutions to match your needs.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoGitMergeOutline /></div>
                  <div className="bullet-content">
                    <h4>Roles That Drive Efficiency</h4>
                    <p>
                      From DevOps engineers and cloud architects to CI/CD specialists
                      and automation experts, we connect you with professionals who
                      drive efficiency and innovation.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCubeOutline /></div>
                  <div className="bullet-content">
                    <h4>Staffing Your Way</h4>
                    <p>
                      Our staffing services are tailored to your goals—whether you
                      require permanent hires, contract professionals, or a dedicated
                      project team.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoRocketSharp /></div>
                  <div className="bullet-content">
                    <h4>Beyond Placement</h4>
                    <p>
                      Beyond placement, we provide end-to-end support, supplying
                      talent that strengthens every stage of your DevOps journey.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCodeSlashOutline /></div>
                  <div className="bullet-content">
                    <h4>From Pipelines to Scale</h4>
                    <p>
                      We help build pipelines, manage cloud infrastructure, and scale
                      operations for long-term success.
                    </p>
                  </div>
                </motion.li>
              </motion.ul>
            </motion.div>

            {/* RIGHT: image (bottom -> top) */}
            <motion.div className="col-md-6 devops-img-col" variants={fadeUp}>
              <div className="devops-image-wrap">
                <img
                  src={DevopsServicesImage1}
                  alt="DevOps Services"
                  className="devops-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default DevopsServices;
