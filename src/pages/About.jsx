import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import "../styles/About.css";

// Local images
import AboutHeroImage from "../assets/about/abouthero.png";
import SecondSectionImage1 from "../assets/about/secondsectionImage1.svg";
import SecondSectionImage2 from "../assets/about/secondsectionImage2.svg";
import FourthSectionImage from "../assets/about/sixsectionImage.svg";

// NEW: Who We Are image (right column)
import WhyUsImage from "../assets/about/whyusimage.png";

// Our Presence assets (same as Home)
import OurPresence from "../assets/home/our-presence.png";
import Country1 from "../assets/home/Country1.jpg";
import Country2 from "../assets/home/Country2.jpg";
import Country3 from "../assets/home/Country3.jpg";
import Country4 from "../assets/home/Country4.png";
import Country5 from "../assets/home/Country5.png";
import Country6 from "../assets/home/Country6.png";

// Presence data (keep inside the component and before return)
const presence = [
  { name: "USA",   img: Country1, alt: "USA flag" },
  { name: "Canada",img: Country2, alt: "Canada flag" },
  { name: "UK",    img: Country3, alt: "UK flag" },
  { name: "India", img: Country4, alt: "India flag" },
  { name: "PAK",   img: Country5, alt: "Pakistan flag" },
  { name: "UAE",   img: Country6, alt: "UAE flag" },
];

function About() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] },
    },
  };

  const heroVariants = {
    hidden: { opacity: 0, scale: 0.95, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 1, ease: "easeOut", staggerChildren: 0.2 },
    },
  };

  // Refs for in-view detection
  const heroRef = useRef(null);
  const whoRef = useRef(null); // Who We Are section
  const secondSectionRef = useRef(null);
  const presenceSectionRef = useRef(null);
  const fourthSectionRef = useRef(null);

  // In-view detection
  const heroInView = useInView(heroRef, { once: false, margin: "-10% 0px" });
  const whoInView = useInView(whoRef, { once: false, margin: "-10% 0px" });
  const secondSectionInView = useInView(secondSectionRef, {
    once: false, margin: "-10% 0px",
  });
  const presenceSectionInView = useInView(presenceSectionRef, {
    once: false, margin: "-10% 0px",
  });
  const fourthSectionInView = useInView(fourthSectionRef, {
    once: false, margin: "-10% 0px",
  });

  // Parallax effect for hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="section section--hero"
        style={{ backgroundImage: `url(${AboutHeroImage})` }}
        ref={heroRef}
      >
        <motion.div
          className="container hero"
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={heroVariants}
          style={{ y: parallaxY }}
        >
          <motion.div
            className="row justify-content-start hero__row mt-5 mb-5"
            variants={containerVariants}
          >
            {/* Use col-md-4 for hero content */}
            <motion.div
              className="col-12 col-md-8 hero__col hero__col--content text-start"
              style={{marginTop: '5rem'}}
              variants={itemVariants}
            >
              <motion.span className="hero__eyebrow" variants={itemVariants}>
                ABOUT US
              </motion.span>

              <motion.h1 className="hero__title fw-light" variants={itemVariants} style={{fontSize: '52px'}}>
                Aligning people, solutions, <br /> and success.
              </motion.h1>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= WHO WE ARE (right below hero) ================= */}
      <section className="section section--about-who" ref={whoRef}>
        <motion.div
          className="container"
          initial="hidden"
          animate={whoInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div
            className="row align-items-center gx-5 who__row"
            variants={containerVariants}
          >
            {/* Left: Heading + Description */}
            <motion.div
              className="col-md-6 who__col who__col--text"
              variants={itemVariants}
            >
              <h2
                className="who__title"
                style={{ color: "#222222" }}
              >
                Who We Are
              </h2>
              <p className="who__description">
                At our core, we connect people, technology, and opportunity. By
                blending recruitment with digital services, we make it easier
                for businesses to grow and innovate.
              </p>
            </motion.div>

            {/* Right: Image only */}
            <motion.div
              className="col-md-6 who__col who__col--image"
              variants={itemVariants}
            >
              <motion.img
                src={WhyUsImage}
                alt="Who We Are visual"
                className="who__image"
                whileHover={{ scale: 1.04, rotate: 1.5 }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
      {/* ================= END WHO WE ARE ================= */}

      {/* THIRD SECTION (Mission / Vision) */}
      <section className="section section--about-second" ref={secondSectionRef}>
        <motion.div
          className="container"
          initial="hidden"
          animate={secondSectionInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-second__col--content order-md-1 order-1"
              variants={itemVariants}
            >
              <motion.h2 className="about-second__title" variants={itemVariants}>
                Our Mission
              </motion.h2>
              <motion.p className="about-second__description" variants={itemVariants}>
                To connect businesses with the right talent and technology
                solutions that drive growth and efficiency. We focus on
                simplifying processes, fostering innovation, and delivering
                measurable results.
              </motion.p>
            </motion.div>
            <motion.div
              className="col-md-6 about-second__col--image order-md-2 order-2"
              variants={itemVariants}
            >
              <motion.img
                src={SecondSectionImage1}
                alt="Second Section Image 1"
                className="about-second__image"
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: 2 }}
              />
            </motion.div>
          </div>
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-second__col--image order-md-1 order-2"
              variants={itemVariants}
            >
              <motion.img
                src={SecondSectionImage2}
                alt="Second Section Image 2"
                className="about-second__image"
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: -2 }}
              />
            </motion.div>
            <motion.div
              className="col-md-6 about-second__col--content order-md-2 order-1"
              variants={itemVariants}
            >
              <motion.h2 className="about-second__title" variants={itemVariants}>
                Our Vision
              </motion.h2>
              <motion.p className="about-second__description" variants={itemVariants}>
                To be the trusted partner for businesses seeking growth through
                the right talent and technology. We envision a world where
                hiring and digital solutions are seamless, enabling companies to
                innovate, scale, and achieve lasting success.
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* OUR PRESENCE */}
      <section
        className="section section--about-presence"
        ref={presenceSectionRef}
        style={{ backgroundImage: `url(${OurPresence})` }}
      >
        <motion.div
          className="container first mt-5 mb-5"
          initial="hidden"
          animate={presenceSectionInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.header className="first__header" variants={itemVariants}>
            <motion.h1 className="first__eyebrow" variants={itemVariants} style={{fontSize: '55px'}}>
              OUR PRESENCE
            </motion.h1>
            <motion.p className="first__lead" variants={itemVariants}>
              We are a trusted recruitment partner helping businesses secure the
              right talent to excel in the digital era. With expertise across
              multiple technology domains, we match organizations with skilled
              professionals who bring innovation, agility, and results. Besides
              being a service provider we specialize in providing tailored
              solutions.
            </motion.p>
          </motion.header>
          <motion.div
            className="presence__container mt-5 mb-0"
            variants={containerVariants}
          >
            <div className="presence__grid">
              {presence.map((country, index) => (
                <motion.div className="presence__item" key={index} variants={itemVariants}>
                  <motion.div
                    className="presence__image-wrapper"
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <motion.img
                      src={country.img}
                      alt={country.alt}
                      className="presence__image"
                      variants={itemVariants}
                    />
                  </motion.div>
                  <motion.h5 className="presence__title" variants={itemVariants}>
                    {country.name}
                  </motion.h5>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* FOURTH SECTION */}
      <section className="section section--about-fourth" ref={fourthSectionRef}>
        <motion.div
          className="container"
          initial="hidden"
          animate={fourthSectionInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="row align-items-end gx-5 mt-5 mb-5">
            <motion.div className="col-md-6 about-fourth__col--image order-md-1 order-2" variants={itemVariants}>
              <motion.img
                src={FourthSectionImage}
                alt="Fourth Section Image"
                className="about-fourth__image"
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: 2 }}
              />
              {/* <motion.div className="about-fourth__overlap-row" variants={itemVariants}>
                <motion.p className="about-fourth__overlap-description" variants={itemVariants}>
                  Enabling businesses with elite talent to drive innovation,
                  optimize operations, and secure long-term growth and success.
                </motion.p>
              </motion.div> */}
            </motion.div>
            <motion.div className="col-md-6 about-fourth__col--content order-md-2 order-1" variants={itemVariants}>
              <motion.div className="about-fourth__content" variants={containerVariants}>
                <motion.h3 className="about-fourth__subheading" variants={itemVariants}>
                  Our Exceptional Strengths
                </motion.h3>
                <motion.h1 className="about-fourth__title" variants={itemVariants}>
                  Precision in Talent, Excellence in Innovation.
                </motion.h1>
                <motion.p className="about-fourth__description" variants={itemVariants}>
                  Silmun provides tailored recruitment solutions, connecting
                  businesses with top professionals in Salesforce, ServiceNow,
                  AI, DevOps, and software development. Our strategic approach
                  ensures access to the right talent, driving innovation and
                  operational excellence to support long-term growth.
                </motion.p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default About;
