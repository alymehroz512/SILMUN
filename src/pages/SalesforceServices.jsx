import React from "react";
import { motion } from "framer-motion";
import {
  IoPersonAddOutline,  // Certified talent
  IoCubeOutline,       // Flexible staffing
  IoConstructOutline,  // Implementation & customization
  IoGitMergeOutline,   // Integration & automation
  IoRocketSharp,       // Ongoing optimization
} from "react-icons/io5";
import "../styles/SalesforceServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import SalesforceServicesImage1 from "../assets/services/SalesforceServicesImage1.svg";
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

function SalesforceServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="salesforce-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="salesforce-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="salesforce-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="salesforce-hero-eyebrow mt-5">Salesforce</p>
                <h1 className="salesforce-hero-title mb-5">
                  Helping businesses grow smarter with Salesforce expertise
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="salesforce-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="salesforce-background-overlay"></div>

        <div className="container position-relative">
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: text (top -> bottom) */}
            <motion.div className="col-md-6 salesforce-content-left" variants={fadeDown}>
              <h3 className="salesforce-subheading mt-5">
                How Silmun Powers Salesforce Success
              </h3>

              <motion.ul className="bullet-list" variants={listStagger}>
                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoPersonAddOutline /></div>
                  <div className="bullet-content">
                    <h4>Certified Talent</h4>
                    <p>
                      We deliver Salesforce administrators, developers, architects,
                      and consultants matched to your stack and roadmap.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCubeOutline /></div>
                  <div className="bullet-content">
                    <h4>Flexible Staffing</h4>
                    <p>
                      Permanent hires, contract specialists, or dedicated project
                      teams—tailored to your goals, timelines, and budget.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoConstructOutline /></div>
                  <div className="bullet-content">
                    <h4>Implementation & Customization</h4>
                    <p>
                      Design scalable orgs, data models, and flows; configure Sales,
                      Service, and Experience Cloud to fit your processes.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoGitMergeOutline /></div>
                  <div className="bullet-content">
                    <h4>Integration & Automation</h4>
                    <p>
                      Connect Salesforce to your apps and automate journeys with
                      APIs, MuleSoft, and Flow for end-to-end efficiency.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoRocketSharp /></div>
                  <div className="bullet-content">
                    <h4>Ongoing Optimization</h4>
                    <p>
                      Admin as a service, release management, and analytics to keep
                      adoption high and value compounding over time.
                    </p>
                  </div>
                </motion.li>
              </motion.ul>
            </motion.div>

            {/* RIGHT: image (bottom -> top) */}
            <motion.div className="col-md-6 salesforce-img-col" variants={fadeUp}>
              <div className="salesforce-image-wrap">
                <img
                  src={SalesforceServicesImage1}
                  alt="Salesforce Services"
                  className="salesforce-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default SalesforceServices;
