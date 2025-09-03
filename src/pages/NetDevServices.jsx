import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "../styles/NetDevServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import NetDevServicesImage1 from "../assets/services/NetDevServicesImage.jpg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

/* ===== Framer Motion variants (aligned with other pages) ===== */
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
      className="netdev-row"
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 30,
        filter: inView ? "blur(0px)" : "blur(4px)",
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="netdev-row-title">{title}</h4>
      <p className="netdev-row-desc">{desc}</p>
    </motion.article>
  );
}

function NetDevServices() {
  const rows = [
    {
      title: "Enterprise Application Development",
      desc: "Building secure, scalable, and high-performing applications tailored to business needs.",
    },
    {
      title: "Web & Mobile Solutions",
      desc: "Developing responsive web applications and cross-platform mobile apps for maximum reach.",
    },
    {
      title: "System Integration",
      desc: "Seamlessly connecting .NET solutions with existing software and databases for cohesive operations.",
    },
    {
      title: "Cloud & API Integration",
      desc: "Implementing cloud-based solutions and APIs to enhance scalability, performance, and accessibility.",
    },
    {
      title: "Maintenance & Support",
      desc: "Providing continuous monitoring, updates, and support to ensure long-term application stability.",
    },
    {
      title: "Custom Solutions",
      desc: "Delivering tailored .NET applications that solve specific industry challenges and drive innovation.",
    },
  ];

  return (
    <>
      {/* HERO (mirrors other pages) */}
      <section
        className="netdev-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="netdev-hero-overlay" />
        <div className="container">
          <div className="row">
            {/* keep hero content width consistent across pages */}
            <div className="col-md-6">
              <motion.div
                className="netdev-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="netdev-hero-eyebrow mt-5">.NET DEVELOPMENT</p>
                <h1 className="netdev-hero-title mb-5">
                  Driving smarter business solutions with .NET
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT (identical structure & feel as Stack/UIUX pages) */}
      <section
        className="netdev-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="netdev-background-overlay" />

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
              className="col-md-6 netdev-content-left"
              variants={fadeDown}
            >
              <h3 className="netdev-subheading mt-5 mb-3">
                How Silmun Drives .NET Success
              </h3>

              <motion.p className="netdev-paragraph mb-0" variants={fadeUp}>
                .NET provides a robust framework for building secure, scalable,
                and high-performance applications. We help businesses implement
                .NET solutions to develop enterprise-grade web, desktop, and
                mobile applications. From architecture design to deployment, our
                .NET services ensure reliability, efficiency, and seamless
                integration with existing systems. By combining technology with
                strategy, we enable companies to deliver impactful solutions
                that drive growth and operational excellence.
              </motion.p>
            </motion.div>

            {/* RIGHT: image auto-matches left column height */}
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

          {/* Row 2: Left heading + Right rows with left border and HRs */}
          <div className="row netdev-duo-row">
            {/* LEFT: section heading */}
            <motion.div
              className="col-md-6"
              variants={fadeDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="netdev-subheading netdev-duo-title">
                Boosting Productivity and Growth through .NET Development
              </h3>
            </motion.div>

            {/* RIGHT: stacked rows */}
            <div className="col-md-6 netdev-rows-col">
              {rows.map((r, idx) => (
                <React.Fragment key={idx}>
                  <RevealRow title={r.title} desc={r.desc} />
                  {idx !== rows.length - 1 && <hr className="netdev-row-hr" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default NetDevServices;
