import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "../styles/ServicenowServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import ServicenowServicesImage1 from "../assets/services/ServicenowServicesImage1.svg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

/* ===== Framer Motion variants (match other pages) ===== */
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

/* Reversible show/hide row on scroll (same behavior as DevOps/AIServices updated pages) */
function RevealRow({ title, desc }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.7, margin: "-10% 0px -10% 0px" });

  return (
    <motion.article
      ref={ref}
      className="servicenow-row"
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 30,
        filter: inView ? "blur(0px)" : "blur(4px)",
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h4 className="servicenow-row-title">{title}</h4>
      <p className="servicenow-row-desc">{desc}</p>
    </motion.article>
  );
}

function ServicenowServices() {
  // Four rows derived from your bullet items
  const rows = [
    {
      title: "IT Workflow Automation",
      desc: "We implement ServiceNow to automate IT operations, ticketing, and incident management — reducing response times and improving system reliability.",
    },
    {
      title: "HR Process Optimization",
      desc: "By leveraging ServiceNow HR workflows, businesses can streamline onboarding, employee requests, and approvals for faster, smoother HR operations.",
    },
    {
      title: "Customer Service Management",
      desc: "ServiceNow enables industries to centralize service requests, track issues, and deliver faster resolutions, enhancing customer satisfaction.",
    },
    {
      title: "Data-Driven Reporting",
      desc: "We connect companies to ServiceNow analytics, providing insights that improve decision-making and identify areas for process improvement.",
    },
    {
      title: "Seamless Integrations",
      desc: "Our ServiceNow implementations integrate with existing systems, ensuring data consistency and cohesive operations across departments.",
    },
    {
      title: "Scalable Enterprise Solutions",
      desc: "We design ServiceNow solutions to grow with your organization, adapting to changing business needs while maintaining efficiency and reliability.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section
        className="servicenow-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="servicenow-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <motion.div
                className="servicenow-hero-copy"
                variants={fadeDown}
                initial="hidden"
                animate="visible"
              >
                <p className="servicenow-hero-eyebrow mt-5">ServiceNow</p>
                <h1 className="servicenow-hero-title mb-5">
                  Helping businesses work smarter with ServiceNow expertise
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="servicenow-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="servicenow-background-overlay"></div>

        <div className="container position-relative">
          {/* Row 1: Left text + Right image (staggered like other pages) */}
          <motion.div
            className="row justify-content-center mt-5 mb-5 align-items-stretch"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.22 }}
          >
            {/* LEFT: heading + paragraph (no bullets) */}
            <motion.div
              className="col-md-6 servicenow-content-left"
              variants={fadeDown}
            >
              <h3 className="servicenow-subheading mt-5 mb-3">
                How Silmun Powers ServiceNow Success
              </h3>

              <motion.p className="servicenow-paragraph mb-0" variants={fadeUp}>
                ServiceNow powers smarter workflows and enterprise efficiency.
                We help businesses implement ServiceNow solutions to automate
                IT, HR, and customer service processes. From streamlining
                approvals to real-time reporting, our ServiceNow services enable
                organizations to reduce manual effort, improve service delivery,
                and enhance operational visibility. By combining strategy with
                technology, we ensure ServiceNow becomes a practical tool that
                drives business productivity and long-term success.
              </motion.p>
            </motion.div>

            {/* RIGHT: image matches content height */}
            <motion.div
              className="col-md-6 servicenow-img-col"
              variants={fadeUp}
            >
              <div className="servicenow-image-wrap">
                <img
                  src={ServicenowServicesImage1}
                  alt="ServiceNow Services"
                  className="servicenow-image"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Row 2: Left heading + Right reversible reveal rows */}
          <div className="row servicenow-duo-row">
            {/* LEFT: section heading */}
            <motion.div
              className="col-md-6"
              variants={fadeDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="servicenow-subheading servicenow-duo-title">
                Shaping the Future of Work with ServiceNow
              </h3>
            </motion.div>

            {/* RIGHT: rows with left border + hr separators */}
            <div className="col-md-6 servicenow-rows-col">
              {rows.map((r, idx) => (
                <React.Fragment key={idx}>
                  <RevealRow title={r.title} desc={r.desc} />
                  {idx !== rows.length - 1 && (
                    <hr className="servicenow-row-hr" />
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

export default ServicenowServices;
