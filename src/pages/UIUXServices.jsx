import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "../styles/UIUXServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import UIUXServicesImage1 from "../assets/services/UIUXServicesImage1.svg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

/* ===== Framer Motion variants (aligned with StackServices) ===== */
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
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

/* Reversible show/hide row on scroll (same behavior as StackServices) */
function RevealRow({ title, desc }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.7, margin: "-10% 0px -10% 0px" });

  return (
    <motion.article
      ref={ref}
      className="uiux-row"
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 30,
        filter: inView ? "blur(0px)" : "blur(4px)",
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="uiux-row-title">{title}</h4>
      <p className="uiux-row-desc">{desc}</p>
    </motion.article>
  );
}

function UIUXServices() {
  // Standardized to SIX rows for consistency with your pattern
  const rows = [
    {
      title: "User-Centered Design",
      desc: "Creating intuitive interfaces that prioritize user needs and enhance engagement.",
    },
    {
      title: "Responsive Design",
      desc: "Ensuring seamless experiences across all devices for consistent usability.",
    },
    {
      title: "Interaction & Navigation",
      desc: "Designing smooth user journeys and efficient navigation for better functionality.",
    },
    {
      title: "Brand-Aligned Experiences",
      desc: "Delivering designs that reflect your brand identity and foster trust.",
    },
  ];

  return (
    <>
      {/* HERO (mirrors StackServices hero) */}
      <section
        className="uiux-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="uiux-hero-overlay" />
        <div className="container">
          <div className="row">
            {/* keep hero content width consistent across pages */}
            <div className="col-md-6">
              <motion.div
                className="uiux-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="uiux-hero-eyebrow mt-5">UI/UX DESIGN</p>
                <h1 className="uiux-hero-title mb-5">
                  Making technology feel effortless for users
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT (identical structure & feel as StackServices) */}
      <section
        className="uiux-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="uiux-background-overlay" />

        <div className="container position-relative">
          {/* Row 1: Left text + Right image (equal heights) */}
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: heading + paragraph */}
            <motion.div
              className="col-md-6 uiux-content-left"
              variants={fadeDown}
            >
              <h3 className="uiux-subheading mt-5 mb-3">
                How Silmun Shapes UI/UX Success
              </h3>

              <motion.p className="uiux-paragraph mb-0" variants={fadeUp}>
                UI/UX design is key to creating meaningful, user-centric digital
                experiences. We help businesses implement design strategies that
                enhance usability, engagement, and brand perception. From
                intuitive interfaces to seamless user journeys, our UI/UX
                solutions ensure applications and platforms are both functional
                and visually compelling.
              </motion.p>
            </motion.div>

            {/* RIGHT: image auto-matches left column height */}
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

          {/* Row 2: Left heading + Right rows with left border and HRs */}
          <div className="row uiux-duo-row">
            {/* LEFT: section heading */}
            <motion.div
              className="col-md-6"
              variants={fadeDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="uiux-subheading uiux-duo-title">
                Redefining Digital Experiences with Powerful UI/UX Design
              </h3>
            </motion.div>

            {/* RIGHT: rows */}
            <div className="col-md-6 uiux-rows-col">
              {rows.map((r, idx) => (
                <React.Fragment key={idx}>
                  <RevealRow title={r.title} desc={r.desc} />
                  {idx !== rows.length - 1 && <hr className="uiux-row-hr" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default UIUXServices;
