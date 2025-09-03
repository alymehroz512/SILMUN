import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "../styles/StackServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import StackServicesImage1 from "../assets/services/StackServicesImage1.jpg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

/* ===== Framer Motion variants (unified with other pages) ===== */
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

/* Reversible show/hide row on scroll (same behavior as other pages) */
function RevealRow({ title, desc }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.7, margin: "-10% 0px -10% 0px" });

  return (
    <motion.article
      ref={ref}
      className="stack-row"
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 30,
        filter: inView ? "blur(0px)" : "blur(4px)",
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="stack-row-title">{title}</h4>
      <p className="stack-row-desc">{desc}</p>
    </motion.article>
  );
}

function StackServices() {
  // Standardized to FOUR rows for consistency
  const rows = [
    {
      title: "Full-Stack Development",
      desc: "We provide end-to-end MERN Stack solutions, covering front-end interfaces, server-side logic, and database management for cohesive applications.",
    },
    {
      title: "Scalable Web Applications",
      desc: "Our MERN implementations ensure applications can handle growth, traffic spikes, and evolving business requirements with ease.",
    },
    {
      title: "Interactive User Experiences",
      desc: "We leverage React to build responsive, intuitive interfaces that enhance engagement and usability across devices.",
    },
    {
      title: "Efficient Backend Systems",
      desc: "Using Node.js and Express.js, we create fast, secure, and reliable server-side applications that support business operations.",
    },
    {
      title: "Data Management with MongoDB",
      desc: "We implement MongoDB for flexible, high-performance data storage, ensuring quick access and seamless integration across applications.",
    },
    {
      title: "Agile Deployment & Support",
      desc: "Our MERN solutions are designed for iterative development, rapid deployment, and continuous improvement to keep businesses ahead in digital innovation.",
    },
  ];

  return (
    <>
      {/* HERO (matches ServiceNow hero styling) */}
      <section
        className="stack-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="stack-hero-overlay" />
        <div className="container">
          <div className="row">
            {/* keep hero content width consistent across pages */}
            <div className="col-md-6">
              <motion.div
                className="stack-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="stack-hero-eyebrow mt-5">MERN STACK</p>
                <h1 className="stack-hero-title mb-5">
                  Scalable apps built with MERN expertise
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT (identical structure & feel) */}
      <section
        className="stack-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="stack-background-overlay" />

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
              className="col-md-6 stack-content-left"
              variants={fadeDown}
            >
              <h3 className="stack-subheading mt-5 mb-3">
                How Silmun Powers MERN Stack Success
              </h3>

              <motion.p className="stack-paragraph mb-0" variants={fadeUp}>
                MERN Stack enables businesses to build fast, scalable, and
                modern web applications. We help industries implement MongoDB,
                Express.js, React, and Node.js to create seamless user
                experiences and robust back-end systems. From responsive
                front-end design to scalable server architecture, our MERN
                solutions empower businesses to innovate, enhance performance,
                and deliver value efficiently. By combining strategy with
                technology, we ensure MERN Stack becomes a practical tool that
                accelerates digital transformation.
              </motion.p>
            </motion.div>

            {/* RIGHT: image auto-matches left column height */}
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

          {/* Row 2: Left heading + Right rows with left border and HRs */}
          <div className="row stack-duo-row">
            {/* LEFT: section heading */}
            <motion.div
              className="col-md-6"
              variants={fadeDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="stack-subheading stack-duo-title">
                Fueling Modern Web Experiences with the MERN Stack
              </h3>
            </motion.div>

            {/* RIGHT: rows */}
            <div className="col-md-6 stack-rows-col">
              {rows.map((r, idx) => (
                <React.Fragment key={idx}>
                  <RevealRow title={r.title} desc={r.desc} />
                  {idx !== rows.length - 1 && <hr className="stack-row-hr" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default StackServices;
