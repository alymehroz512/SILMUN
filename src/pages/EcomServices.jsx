import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "../styles/EcomServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import EcomServicesImage1 from "../assets/services/EcomServicesImage1.jpg";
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
      className="ecom-row"
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 30,
        filter: inView ? "blur(0px)" : "blur(4px)",
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="ecom-row-title">{title}</h4>
      <p className="ecom-row-desc">{desc}</p>
    </motion.article>
  );
}

function EcomServices() {
  const rows = [
    {
      title: "Custom Online Stores",
      desc: "Creating tailored e-commerce platforms that align with business goals and brand identity.",
    },
    {
      title: "Payment & Checkout Integration",
      desc: "Implementing secure, seamless payment gateways for smooth customer transactions.",
    },
    {
      title: "Inventory & Order Management",
      desc: "Optimizing product catalogs, stock tracking, and order fulfillment for efficiency.",
    },
    {
      title: "Customer Experience Optimization",
      desc: "Enhancing usability, navigation, and engagement to boost conversions and satisfaction.",
    },
  ];

  return (
    <>
      {/* HERO (mirrors other pages) */}
      <section
        className="ecom-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="ecom-hero-overlay" />
        <div className="container">
          <div className="row">
            {/* keep hero content width consistent across pages */}
            <div className="col-md-6">
              <motion.div
                className="ecom-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="ecom-hero-eyebrow mt-5">E-COMMERCE</p>
                <h1 className="ecom-hero-title mb-5">
                  Innovating the future of online retail
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT (identical structure & feel as Stack/UIUX/.NET) */}
      <section
        className="ecom-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="ecom-background-overlay" />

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
              className="col-md-6 ecom-content-left"
              variants={fadeDown}
            >
              <h3 className="ecom-subheading mt-5 mb-3">
                How Silmun Powers E-Commerce Success
              </h3>

              <motion.p className="ecom-paragraph mb-0" variants={fadeUp}>
                We help businesses implement robust e-commerce solutions that
                drive sales, streamline operations, and enhance customer
                experiences. From responsive storefronts to secure payment
                systems, our E-commerce services enable industries to build
                scalable and efficient digital platforms that meet modern
                business demands.
              </motion.p>
            </motion.div>

            {/* RIGHT: image auto-matches left column height */}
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

          {/* Row 2: Left heading + Right rows with left border and HRs */}
          <div className="row ecom-duo-row">
            {/* LEFT: section heading */}
            <motion.div
              className="col-md-6"
              variants={fadeDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="ecom-subheading ecom-duo-title">
                Turning Clicks into Growth with E-Commerce Success
              </h3>
            </motion.div>

            {/* RIGHT: stacked rows */}
            <div className="col-md-6 ecom-rows-col">
              {rows.map((r, idx) => (
                <React.Fragment key={idx}>
                  <RevealRow title={r.title} desc={r.desc} />
                  {idx !== rows.length - 1 && <hr className="ecom-row-hr" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default EcomServices;
