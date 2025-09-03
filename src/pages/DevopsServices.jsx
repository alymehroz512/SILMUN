import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "../styles/DevopsServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import DevopsServicesImage1 from "../assets/services/DevopsServicesImage1.svg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

/* ===== Framer Motion variants (match AIServices) ===== */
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

/* Show/Hide on scroll (reversible) */
function RevealRow({ title, desc }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.7, margin: "-10% 0px -10% 0px" });

  return (
    <motion.article
      ref={ref}
      className="devops-row"
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 30,
        filter: inView ? "blur(0px)" : "blur(4px)",
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="devops-row-title">{title}</h4>
      <p className="devops-row-desc">{desc}</p>
    </motion.article>
  );
}

function DevopsServices() {
  const rows = [
    {
      title: "DevOps in Software Delivery",
      desc:
        "We help businesses adopt DevOps practices to accelerate software delivery. By automating deployments, streamlining release cycles, and reducing errors, we ensure faster time-to-market with greater reliability.",
    },
    {
      title: "DevOps in Infrastructure Management",
      desc:
        "Our DevOps solutions enable industries to manage infrastructure more efficiently through automation and continuous monitoring. This reduces downtime, improves scalability, and ensures systems remain secure and responsive.",
    },
    {
      title: "DevOps in Collaboration",
      desc:
        "We bridge development and operations teams with modern DevOps tools and culture. This fosters better communication, eliminates silos, and creates a shared responsibility for delivering high-quality solutions.",
    },
    {
      title: "DevOps in Business Agility",
      desc:
        "By implementing DevOps, we help businesses become more agile and adaptive. Continuous integration and delivery empower industries to respond quickly to market changes, innovate faster, and maintain a competitive edge.",
    },
  ];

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
          {/* Row 1: Left text + Right image (with stagger) */}
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: heading + paragraph */}
            <motion.div className="col-md-6 devops-content-left" variants={fadeDown}>
              <h3 className="devops-subheading mt-5 mb-3">
                How Silmun Drives DevOps Success
              </h3>

              <motion.p className="devops-paragraph mb-0" variants={fadeUp}>
                DevOps is at the core of faster, more reliable software delivery.
                We implement DevOps practices to automate deployments, streamline
                release cycles, and enhance collaboration between development and
                operations teams. From continuous integration to infrastructure as
                code, our DevOps solutions help companies reduce errors, increase
                scalability, and accelerate time-to-market. By combining technology
                with strategy, we ensure DevOps becomes a practical tool that
                drives efficiency and business agility.
              </motion.p>
            </motion.div>

            {/* RIGHT: image matches content height */}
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

          {/* Row 2: Left heading + Right reversible reveal rows */}
          <div className="row devops-duo-row">
            {/* LEFT: section heading */}
            <motion.div
              className="col-md-6"
              variants={fadeDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="devops-subheading devops-duo-title">
                Unlocking Speed, Agility, and Growth with DevOps
              </h3>
            </motion.div>

            {/* RIGHT: rows with left border + hr separators */}
            <div className="col-md-6 devops-rows-col">
              {rows.map((r, idx) => (
                <React.Fragment key={idx}>
                  <RevealRow title={r.title} desc={r.desc} />
                  {idx !== rows.length - 1 && <hr className="devops-row-hr" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default DevopsServices;
