import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "../styles/SalesforceServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import SalesforceServicesImage1 from "../assets/services/SalesforceServicesImage1.svg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

/* ===== Framer Motion variants (match AIServices/DevOps) ===== */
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

/* Reversible show/hide on scroll (same as DevOps final) */
function RevealRow({ title, desc }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.7, margin: "-10% 0px -10% 0px" });

  return (
    <motion.article
      ref={ref}
      className="salesforce-row"
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 30,
        filter: inView ? "blur(0px)" : "blur(4px)",
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="salesforce-row-title">{title}</h4>
      <p className="salesforce-row-desc">{desc}</p>
    </motion.article>
  );
}

function SalesforceServices() {
  // use your six items here; if you want exactly four, just trim this array
  const rows = [
    {
      title: "Streamlined Sales Processes",
      desc:
        "We implement Salesforce to automate lead management, track opportunities, and optimize sales pipelines — enabling faster, more efficient conversions.",
    },
    {
      title: "Enhanced Customer Service",
      desc:
        "By leveraging Salesforce Service Cloud, businesses can deliver personalized, responsive support, improving satisfaction and loyalty.",
    },
    {
      title: "Marketing Automation",
      desc:
        "Salesforce Marketing Cloud integration helps industries run targeted campaigns, analyze engagement, and optimize ROI.",
    },
    {
      title: "Data-Driven Insights",
      desc:
        "We connect companies to Salesforce analytics tools, transforming raw data into actionable insights for smarter decision-making.",
    },
    {
      title: "Seamless Integration",
      desc:
        "We bridge Salesforce with other business systems to ensure smooth data flow and cohesive operations across the organization.",
    },
    {
      title: "Scalable Solutions",
      desc:
        "Our Salesforce implementations are designed to grow with your business, adapting to changing needs and supporting long-term expansion.",
    },
  ];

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
          {/* Row 1: Left text + Right image (with stagger) */}
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: heading + paragraph */}
            <motion.div
              className="col-md-6 salesforce-content-left"
              variants={fadeDown}
            >
              <h3 className="salesforce-subheading mt-5 mb-3">
                How Silmun Powers Salesforce Success
              </h3>

              <motion.p className="salesforce-paragraph mb-0" variants={fadeUp}>
                Salesforce is at the center of smarter customer relationship
                management. We help businesses implement Salesforce solutions to
                streamline sales, service, and marketing operations. From
                automation of workflows to real-time analytics, our Salesforce
                services enable companies to enhance customer engagement,
                improve team efficiency, and drive growth. By combining strategy
                with technology, we ensure Salesforce becomes a practical tool
                that transforms business operations and delivers measurable
                results.
              </motion.p>
            </motion.div>

            {/* RIGHT: image matches content height */}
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

          {/* Row 2: Left heading + Right reversible reveal rows */}
          <div className="row salesforce-duo-row">
            {/* LEFT: section heading (animated) */}
            <motion.div
              className="col-md-4"
              variants={fadeDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="salesforce-subheading salesforce-duo-title">
                Empowering Enterprises with Smarter Salesforce Workflows
              </h3>
            </motion.div>

            {/* RIGHT: rows with left border + hr separators */}
            <div className="col-md-8 salesforce-rows-col">
              {rows.map((r, idx) => (
                <React.Fragment key={idx}>
                  <RevealRow title={r.title} desc={r.desc} />
                  {idx !== rows.length - 1 && (
                    <hr className="salesforce-row-hr" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default SalesforceServices;
