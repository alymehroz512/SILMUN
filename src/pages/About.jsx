import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import "../styles/About.css";
// Local images
import AboutHeroImage from '../assets/about/abouthero.png';
import AboutFirstSectionNew from "../assets/about/aboutfirstsection.svg";
import SecondSectionImage1 from "../assets/about/secondsectionImage1.svg";
import SecondSectionImage2 from "../assets/about/secondsectionImage2.svg";
import FourthSectionImage from "../assets/about/sixsectionImage.svg";

function About() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const heroVariants = {
    hidden: { opacity: 0, scale: 0.95, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  // Refs for in-view detection
  const heroRef = useRef(null);
  const firstSectionRef = useRef(null);
  const secondSectionRef = useRef(null);
  const fourthSectionRef = useRef(null);

  // In-view detection with adjusted margin
  const heroInView = useInView(heroRef, { once: false, margin: "-10% 0px" });
  const firstSectionInView = useInView(firstSectionRef, { once: false, margin: "-10% 0px" });
  const secondSectionInView = useInView(secondSectionRef, { once: false, margin: "-10% 0px" });
  const fourthSectionInView = useInView(fourthSectionRef, { once: false, margin: "-10% 0px" });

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
            <motion.div
              className="col-12 col-md-12 hero__col hero__col--content text-start"
              variants={itemVariants}
            >
              <motion.h1
                className="hero__title text-capitalize"
                style={{ color: '#07FBFF' }}
                variants={itemVariants}
              >
                about us
              </motion.h1>
              <motion.p
                className="hero__subtitle w-75"
                style={{ color: '#FFFFFF' }}
                variants={itemVariants}
              >
                Being a software service provider, Silmun is a trusted recruitment agency specializing in Salesforce, ServiceNow, AI, and DevOps talent acquisition. With a focus on precision and excellence, we help businesses scale by providing the right professionals to meet their technological and operational needs.
              </motion.p>
              {/* Uncomment if needed
              <motion.div className="hero__actions" variants={itemVariants}>
                <Link to="#" className="btn btn--outline">
                  Read More
                </Link>
              </motion.div>
              */}
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* SECOND SECTION */}
      <section
        className="section section--about-first"
        ref={firstSectionRef}
      >
        <motion.div
          className="container"
          initial="hidden"
          animate={firstSectionInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="row align-items-center gx-4 mt-5">
            <motion.div
              className="col-md-6 about-first__col--content order-md-1 order-1"
              variants={itemVariants}
            >
              <motion.h3
                className="about-first__subheading"
                variants={itemVariants}
              >
                About Us
              </motion.h3>
              <motion.h1
                className="about-first__title"
                variants={itemVariants}
              >
                Connecting businesses with exceptional talent to drive success.
              </motion.h1>
              <div className="about-first__image-container d-md-none">
                <motion.img
                  src={AboutFirstSectionNew}
                  alt="About First Section"
                  className="about-first__image"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                />
              </div>
              <motion.div
                className="about-first__content"
                variants={containerVariants}
              >
                <ul className="about-first__list">
                  {[
                    "24/7 Global Support",
                    "Exceptional Placement Success",
                    "Extensive Talent Network",
                    "Accelerated Hiring Process",
                    "Established Presence on Leading Platforms",
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      className="about-first__list-item"
                      variants={itemVariants}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
            <motion.div
              className="col-md-6 about-first__col--image order-md-2 order-2 d-none d-md-block"
              variants={itemVariants}
            >
              <motion.img
                src={AboutFirstSectionNew}
                alt="About First Section"
                className="about-first__image"
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: 2 }}
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* THIRD SECTION */}
      <section
        className="section section--about-second"
        ref={secondSectionRef}
      >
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
              <motion.h2
                className="about-second__title"
                variants={itemVariants}
              >
                Mission
              </motion.h2>
              <motion.p
                className="about-second__description"
                variants={itemVariants}
              >
                Silmun is focused on providing exceptional recruitment solutions
                that drive business success. We specialize in sourcing top-tier
                talent in Salesforce, ServiceNow, AI, and DevOps, empowering
                organizations with the expertise needed to drive innovation,
                efficiency, and sustained growth.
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
              <motion.h2
                className="about-second__title"
                variants={itemVariants}
              >
                Vision
              </motion.h2>
              <motion.p
                className="about-second__description"
                variants={itemVariants}
              >
                At Silmun, our vision is to be the leading recruitment agency
                that shapes the future of business by connecting organizations
                with exceptional talent across emerging technology sectors. We
                aim to build a dynamic network of highly skilled professionals
                in Salesforce, ServiceNow, AI, and DevOps, empowering businesses
                to drive innovation and achieve operational excellence.
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* FOURTH SECTION */}
      <section
        className="section section--about-fourth"
        ref={fourthSectionRef}
      >
        <motion.div
          className="container"
          initial="hidden"
          animate={fourthSectionInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="row align-items-end gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-fourth__col--image order-md-1 order-2"
              variants={itemVariants}
            >
              <motion.img
                src={FourthSectionImage}
                alt="Fourth Section Image"
                className="about-fourth__image"
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: 2 }}
              />
              <motion.div
                className="about-fourth__overlap-row"
                variants={itemVariants}
              >
                <motion.p
                  className="about-fourth__overlap-description"
                  variants={itemVariants}
                >
                  Enabling businesses with elite talent to drive innovation,
                  optimize operations, and secure long-term growth and success.
                </motion.p>
              </motion.div>
            </motion.div>
            <motion.div
              className="col-md-6 about-fourth__col--content order-md-2 order-1"
              variants={itemVariants}
            >
              <motion.div
                className="about-fourth__content"
                variants={containerVariants}
              >
                <motion.h3
                  className="about-fourth__subheading"
                  variants={itemVariants}
                >
                  Our Exceptional Strengths
                </motion.h3>
                <motion.h1
                  className="about-fourth__title"
                  variants={itemVariants}
                >
                  Precision in Talent, Excellence in Innovation.
                </motion.h1>
                <motion.p
                  className="about-fourth__description"
                  variants={itemVariants}
                >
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