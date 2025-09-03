import React from "react";
import { motion } from "framer-motion";
import {
  IoPeopleOutline,      // People-first commerce talent
  IoConstructOutline,   // Storefronts & platforms
  IoGitMergeOutline,    // Integrations & payments
  IoCubeOutline,        // Flexible staffing
  IoRocketSharp,        // End-to-end optimization & growth
} from "react-icons/io5";
import "../styles/EcomServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import EcomServicesImage1 from "../assets/services/EcomServicesImage1.jpg"; // change if your asset differs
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

function EcomServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="ecom-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="ecom-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="ecom-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="ecom-hero-eyebrow mt-5">E-Commerce</p>
                <h1 className="ecom-hero-title mb-5">
                  Build high-converting, scalable storefronts that customers love
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="ecom-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="ecom-background-overlay"></div>

        <div className="container position-relative">
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: text (top -> bottom) */}
            <motion.div className="col-md-6 ecom-content-left" variants={fadeDown}>
              <h3 className="ecom-subheading mt-5">
                How Silmun Powers E-Commerce Success
              </h3>

              <motion.ul className="bullet-list" variants={listStagger}>
                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoPeopleOutline /></div>
                  <div className="bullet-content">
                    <h4>People-First Commerce Talent</h4>
                    <p>
                      We connect you with e-commerce specialists—frontend engineers,
                      platform developers, solution architects, and analysts—who
                      design for conversion and scale from day one.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoConstructOutline /></div>
                  <div className="bullet-content">
                    <h4>Storefronts & Platforms</h4>
                    <p>
                      Shopify/Shopify Plus, WooCommerce, and headless builds
                      (React/Next.js, Node). Robust PDP/PLP, cart & checkout flows,
                      subscriptions, and localization baked in.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoGitMergeOutline /></div>
                  <div className="bullet-content">
                    <h4>Integrations & Payments</h4>
                    <p>
                      Gateways (e.g., Stripe, Braintree), ERP/CRM, OMS/WMS, tax &
                      shipping, marketplaces, and CDP/analytics—stitched together
                      with reliable APIs and webhooks.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoCubeOutline /></div>
                  <div className="bullet-content">
                    <h4>Flexible Staffing</h4>
                    <p>
                      Permanent hires, contract specialists, or a dedicated squad—our
                      staffing adapts to your goals, timelines, and budget with a
                      seamless team fit.
                    </p>
                  </div>
                </motion.li>

                <motion.li className="bullet-item" variants={listItem}>
                  <div className="bullet-icon"><IoRocketSharp /></div>
                  <div className="bullet-content">
                    <h4>End-to-End Growth & Optimization</h4>
                    <p>
                      Performance, SEO, A/B testing, CRO, and ongoing iteration to
                      improve speed, conversion, and lifetime value—long after launch.
                    </p>
                  </div>
                </motion.li>
              </motion.ul>
            </motion.div>

            {/* RIGHT: image (bottom -> top) */}
            <motion.div className="col-md-6 ecom-img-col" variants={fadeUp}>
              <div className="ecom-image-wrap">
                <img
                  src={EcomServicesImage1}
                  alt="E-Commerce Services"
                  className="ecom-image"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default EcomServices;
