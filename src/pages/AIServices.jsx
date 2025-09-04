import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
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
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

// Reusable row that shows/hides based on scroll
function RevealRow({ title, desc }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.7, margin: "-10% 0px -10% 0px" });

  return (
    <motion.article
      ref={ref}
      className="ai-row"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="ai-row-title">{title}</h4>
      <p className="ai-row-desc">{desc}</p>
    </motion.article>
  );
}

function AIServices() {
  const rows = [
    {
      title: "AI in Business Operations",
      desc:
        "We help industries integrate AI into day-to-day operations, from automating repetitive processes to optimizing resource allocation. By implementing AI-driven workflows, businesses achieve higher accuracy, reduce costs, and free up teams to focus on strategic goals.",
    },
    {
      title: "AI in Data Analytics",
      desc:
        "Our solutions connect businesses to the power of AI-driven analytics. We implement tools that process large datasets, uncover trends, and predict outcomes — enabling companies to make data-backed decisions with speed and confidence.",
    },
    {
      title: "AI in Customer Engagement",
      desc:
        "We deploy AI solutions that personalize experiences and improve service quality. From intelligent chatbots to predictive support systems, we help businesses enhance customer satisfaction and build lasting loyalty through smarter interactions.",
    },
    {
      title: "AI in Industry Innovation",
      desc:
        "We partner with industries to apply AI in reshaping traditional models. Whether in healthcare, retail, finance, or manufacturing, our AI implementations foster innovation, unlock new opportunities, and ensure businesses stay ahead in competitive markets.",
    },
  ];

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

      {/* CONTENT (Row 1) */}
      <section
        className="ai-section"
        style={{ backgroundImage: `url(${BackgroundImage})`, opacity: "1" }}
      >
        <div className="ai-background-overlay"></div>

        <div className="container position-relative">
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: heading + paragraph only */}
            <motion.div className="col-md-6 ai-content-left" variants={fadeDown}>
              <h3 className="ai-subheading mt-5 mb-3">
                How Silmun Powers Artificial Intelligence Innovation
              </h3>

              <motion.p className="ai-paragraph mb-0" variants={fadeUp}>
                Artificial Intelligence is at the heart of smarter business
                operations. We leverage AI to streamline workflows, automate
                repetitive tasks, and uncover insights that drive better
                decision-making. From predictive analytics to intelligent
                chatbots, our AI solutions help companies reduce costs, enhance
                customer experiences, and improve efficiency. By combining
                technology with strategy, we ensure AI becomes a practical tool
                that supports your growth.
              </motion.p>
            </motion.div>

            {/* RIGHT: image matches content height */}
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

          {/* CONTENT (Row 2 - NEW) */}
          <div className="row ai-duo-row">
            {/* LEFT: new heading */}
            <div className="col-md-6 ai-duo-col-left-sticky">
              <p className="ai-subheading ai-duo-title">
                Driving Innovation and Growth <br /> through Artificial Intelligence
              </p>
            </div>

            {/* RIGHT: rows with scroll reveal + hr separators */}
            <div className="col-md-6 ai-cards-col">
              {rows.map((r, idx) => (
                <React.Fragment key={idx}>
                  <RevealRow title={r.title} desc={r.desc} />
                  {idx !== rows.length - 1 && <hr className="ai-row-hr" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AIServices;
