import React from "react";
import { motion } from "framer-motion";
import {
  IoPeopleOutline,     // People-first innovation
  IoSearchOutline,     // Talent connection
  IoPersonAddOutline,  // Expert recruitment
  IoCubeOutline,       // Flexible staffing
  IoRocketSharp,       // End-to-end support / deployment
} from "react-icons/io5";
import "../styles/AIServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import AIServicesImage from "../assets/services/AIServicesImage1.svg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

// ===== Framer Motion variants =====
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

function AIServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="ai-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="ai-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="ai-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="ai-hero-eyebrow mt-5">Artificial Intelligence</p>
                <h1 className="ai-hero-title mb-5">
                  Harnessing artificial intelligence to power real-world
                  innovation
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="ai-section"
        style={{ backgroundImage: `url(${BackgroundImage})`, opacity: "1" }}
      >
        <div className="ai-background-overlay"></div>

        <div className="container position-relative">
          {/* content block */}
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: copy */}
            <motion.div className="col-md-6 ai-content-left" variants={fadeDown}>
              <h3 className="ai-subheading mt-5 mb-5">
                How Silmun Powers Artificial Intelligence Innovation
              </h3>

              <motion.ul className="bullet-list" variants={listStagger}>
                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon">
                    <IoPeopleOutline />
                  </div>
                  <div className="bullet-content">
                    <h4>Innovation with Artificial Intelligence</h4>
                    <p>At Silmun, we believe AI innovation starts with people.</p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon">
                    <IoSearchOutline />
                  </div>
                  <div className="bullet-content">
                    <h4>Connect the Brightest Minds</h4>
                    <p>
                      Our mission is to connect organizations with the brightest
                      minds in AI, ensuring they don’t just adapt to the future —
                      they help shape it.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon">
                    <IoPersonAddOutline />
                  </div>
                  <div className="bullet-content">
                    <h4>Expert Recruitment</h4>
                    <p>
                      We recruit specialists across data science, machine learning,
                      natural language processing, and computer vision—delivering
                      talent that drives real results.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon">
                    <IoCubeOutline />
                  </div>
                  <div className="bullet-content">
                    <h4>Flexible Staffing</h4>
                    <p>
                      Whether full-time hires, contract specialists, or
                      project-based teams—we align with your goals and timelines.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon">
                    <IoRocketSharp />
                  </div>
                  <div className="bullet-content">
                    <h4>End-to-End Support</h4>
                    <p>
                      From exploration to large-scale deployment, Silmun supports
                      every stage of AI adoption to ensure seamless integration and
                      long-term success.
                    </p>
                  </div>
                </motion.li>
              </motion.ul>
            </motion.div>

            {/* RIGHT: image (bottom -> top) */}
            <motion.div className="col-md-6 ai-img-col" variants={fadeUp}>
              <div className="ai-image-wrap">
                <img
                  src={AIServicesImage}
                  alt="AI Services"
                  className="ai-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default AIServices;
