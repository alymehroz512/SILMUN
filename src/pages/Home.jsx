import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import "../styles/Home.css";
import HomeHeroImage from "../assets/home/heroSection.png";
import SalesForce from "../assets/home/SalesForce.svg";
import ServiceNow from "../assets/home/ServiceNow.svg";
import ECommerce from "../assets/home/E-Commerce.svg";
import WebDev from "../assets/home/WebDev.svg";
import MobileDev from "../assets/home/MobileDev.svg";
import GameDev from "../assets/home/GamingDev.svg";
import UIUXDev from "../assets/home/UIUXDev.svg";
import DevOps from "../assets/home/DevOps.svg";
import SQADev from "../assets/home/SQA.svg";
import CarouselImage1 from "../assets/home/CarouselImage1.png";
import CarouselImage2 from "../assets/home/CarouselImage2.png";
import CarouselImage3 from "../assets/home/CarouselImage3.png";
import CarouselImage4 from "../assets/home/CarouselImage4.png";
import CarouselImage5 from "../assets/home/CarouselImage5.png";
import CarouselImage6 from "../assets/home/CarouselImage6.png";
import CarouselImage7 from "../assets/home/CarouselImage7.png";
import CarouselImage8 from "../assets/home/CarouselImage8.png";
import RS1 from "../assets/home/RS1.svg";
import RS2 from "../assets/home/RS2.svg";
import RS3 from "../assets/home/RS3.svg";
import RS4 from "../assets/home/RS4.svg";
import RS5 from "../assets/home/RS5.svg";
import RS6 from "../assets/home/RS6.svg";
import RS7 from "../assets/home/RS7.svg";
import RS8 from "../assets/home/RS8.svg";
import Choose from "../assets/home/Choose.svg";
import OurPresence from "../assets/home/our-presence.png";
import Country1 from "../assets/home/Country1.jpg";
import Country2 from "../assets/home/Country2.jpg";
import Country3 from "../assets/home/Country3.jpg";
import Country4 from "../assets/home/Country4.png";
import Country5 from "../assets/home/Country5.png";
import Country6 from "../assets/home/Country6.png";

function Home() {
  const services = [
    { title: "SALESFORCE", img: SalesForce, alt: "Salesforce illustration" },
    { title: "SERVICE NOW", img: ServiceNow, alt: "Service Now illustration" },
    { title: "ARTIFICIAL INTELLIGENCE", img: SQADev, alt: "Artificial Intelligence illustration" },
    { title: "MERN STACK", img: WebDev, alt: "Web development illustration" },
    { title: "MOBILE APP DEVELOPMENT", img: MobileDev, alt: "Mobile app development illustration" },
    { title: ".Net DEVELOPMENT", img: GameDev, alt: "Game development illustration" },
    { title: "UI UX DESIGN", img: UIUXDev, alt: "UI/UX design illustration" },
    { title: "DEVOPS DEVELOPMENT", img: DevOps, alt: "DevOps development illustration" },
    { title: "E-COMMERCE SITES", img: ECommerce, alt: "E-commerce sites illustration" },
  ];

  const presence = [
    { name: "USA", img: Country1, alt: "USA flag" },
    { name: "Canada", img: Country2, alt: "Canada flag" },
    { name: "UK", img: Country3, alt: "UK flag" },
    { name: "India", img: Country4, alt: "India flag" },
    { name: "PAK", img: Country5, alt: "Pakistan flag" },
    { name: "UAE", img: Country6, alt: "UAE flag" },
  ];

  const industries = [
    {
      name: "Healthcare Services",
      image: CarouselImage1,
      description:
        "Providing innovative solutions to enhance patient care, streamline operations, and improve overall healthcare outcomes across the industry.",
    },
    {
      name: "FinTech & Banking",
      image: CarouselImage2,
      description:
        "Offering advanced technology solutions that improve security, efficiency, and customer experience in the financial and banking sectors.",
    },
    {
      name: "E-Commerce & Retail",
      image: CarouselImage3,
      description:
        "Delivering end-to-end e-commerce solutions, from custom storefronts to secure payment systems, for a seamless online shopping experience.",
    },
    {
      name: "Edu. Techs & E-learning",
      image: CarouselImage4,
      description:
        "Creating scalable, technology-driven platforms that enhance learning engagement, accessibility, and educational outcomes across all sectors.",
    },
    {
      name: "Logistics & Supply Chain",
      image: CarouselImage5,
      description:
        "Streamlining logistics and supply chain operations with technology-driven solutions for improved efficiency, visibility, and performance.",
    },
    {
      name: "CRM Services",
      image: CarouselImage6,
      description:
        "Offering CRM solutions with Salesforce and ServiceNow to automate workflows, optimize customer relationships, and drive business efficiency.",
    },
    {
      name: "Startups & SMBs",
      image: CarouselImage7,
      description:
        "Providing scalable solutions, strategic planning, and technology to foster the growth and long-term success of startups and SMBs.",
    },
    {
      name: "AI Driven Solutions",
      image: CarouselImage8,
      description:
        "Leveraging AI technology to optimize business operations with data-driven insights, automation, and intelligent decision-making for growth.",
    },
  ];

  const recruitmentSolutions = [
    { title: "IT Staffing Services", icon: RS1 },
    { title: "Technical Talent Acquisition", icon: RS2 },
    { title: "Executive Search (CTO, CIO, etc.)", icon: RS3 },
    { title: "Contract & Remote Hiring", icon: RS4 },
    { title: "Freelance & Project-Based", icon: RS5 },
    { title: "Staff Augmentation", icon: RS6 },
    { title: "Recruitment Process Outsourcing (RPO)", icon: RS7 },
    { title: "Offshore / Nearshore Hiring Solutions", icon: RS8 },
  ];

  const keywords = ["INNOVATIVE", "RELIABLE", "EFFICIENT", "COST EFFECTIVE"];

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

  const scrollVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  // Refs for scroll and view tracking
  const heroRef = useRef(null);
  const firstSectionRef = useRef(null);
  const industriesRef = useRef(null);
  const whatWeDoRef = useRef(null);
  const recruitmentRef = useRef(null);
  const chooseRef = useRef(null);

  const heroInView = useInView(heroRef, { once: false, margin: "-10% 0px" });
  const firstSectionInView = useInView(firstSectionRef, { once: false, margin: "-10% 0px" });
  const industriesInView = useInView(industriesRef, { once: false, margin: "-10% 0px" });
  const whatWeDoInView = useInView(whatWeDoRef, { once: false, margin: "-10% 0px" });
  const recruitmentInView = useInView(recruitmentRef, { once: false, margin: "-10% 0px" });
  const chooseInView = useInView(chooseRef, { once: false, margin: "-10% 0px" });

  // Scroll-based parallax effect
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      slidesToScroll: 1,
      align: "start",
    },
    [
      Autoplay({
        delay: 2000,
        stopOnMouseEnter: true,
        stopOnInteraction: false,
      }),
    ]
  );

  useEffect(() => {
    if (emblaApi && industriesInView) {
      emblaApi.reInit();
    }
  }, [emblaApi, industriesInView]);

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="section section--hero"
        style={{ backgroundImage: `url(${HomeHeroImage})` }}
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
                className="hero__title text-uppercase mt-5"
                variants={itemVariants}
              >
                <span style={{ color: "#fff" }}>
                  Empowering Businesses with <br />
                </span>{" "}
                <span className="hero__brand">
                  <TypeAnimation
                    sequence={["Exceptional Talent", 2000, "", 1000]}
                    wrapper="span"
                    cursor={true}
                    repeat={Infinity}
                    style={{ color: "#07FBFF" }}
                  />
                </span>
              </motion.h1>
              <motion.p className="hero__subtitle w-75" variants={itemVariants}>
                We deliver specialized talent across diverse technology domains,
                helping organizations build the teams that turn vision into
                reality.
              </motion.p>
              <motion.div className="hero__keywords" variants={containerVariants}>
                <div className="hero__keywords-inline d-none d-sm-flex align-items-center gap-2 flex-wrap flex-lg-nowrap">
                  {keywords.map((keyword, index) => (
                    <React.Fragment key={index}>
                      <motion.span
                        className="hero__badge"
                        style={{ marginTop: "-3px", color: "#fff" }}
                        variants={itemVariants}
                      >
                        {keyword}
                      </motion.span>
                      {index < keywords.length - 1 && (
                        <div
                          className="vr hero__vr"
                          style={{ backgroundColor: "#07FBFF" }}
                        ></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <ul className="hero__keywords-list d-sm-none list-unstyled">
                  {keywords.map((keyword, index) => (
                    <motion.li
                      key={index}
                      className="hero__badge"
                      variants={itemVariants}
                    >
                      {keyword}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
              <motion.div className="hero__actions" variants={itemVariants}>
                <Link to="/contact" className="btn btn--outline text-uppercase">
                  get in touch
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* FIRST SECTION: OUR PRESENCE */}
      <section
        className="section section--first"
        ref={firstSectionRef}
        style={{ backgroundImage: `url(${OurPresence})` }}
      >
        <motion.div
          className="container first mt-5 mb-5"
          initial="hidden"
          animate={firstSectionInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.header className="first__header" variants={itemVariants}>
            <motion.h1 className="first__eyebrow" variants={itemVariants}>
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
                <motion.div
                  className="presence__item"
                  key={index}
                  variants={itemVariants}
                >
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

      {/* THIRD SECTION: INDUSTRIES WE SERVE */}
      <section className="section section--industries" ref={industriesRef}>
        <motion.div
          className="container industries"
          initial="hidden"
          animate={industriesInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.header
            className="industries__header text-center mb-5"
            variants={itemVariants}
          >
            <motion.h1
              className="industries__title"
              style={{ color: "#222222" }}
              variants={itemVariants}
            >
              Industries We Serve
            </motion.h1>
            <motion.p
              className="industries__description"
              style={{ color: "#6C6C6C" }}
              variants={itemVariants}
            >
              At Silmun, we provide tailored recruitment and technology
              solutions across industries, streamlining hiring and enhancing
              operations. Our expertise drives innovation, growth, and
              long-term success.
            </motion.p>
          </motion.header>
          <div className="industries__carousel mt-5 mb-5" ref={emblaRef}>
            <div className="industries__carousel-container">
              {industries.map((industry, i) => (
                <motion.div
                  className="industries__carousel-slide"
                  key={i}
                  initial="hidden"
                  animate={industriesInView ? "visible" : "hidden"}
                  variants={scrollVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="industries__item">
                    <motion.div
                      className="industries__item-bg"
                      style={{ backgroundImage: `url(${industry.image})` }}
                      variants={itemVariants}
                    ></motion.div>
                    <motion.div
                      className="industries__item-content"
                      variants={containerVariants}
                    >
                      <motion.h3
                        className="industries__item-title"
                        variants={itemVariants}
                      >
                        {industry.name}
                      </motion.h3>
                      <motion.p
                        className="industries__item-text"
                        variants={itemVariants}
                      >
                        {industry.description}
                      </motion.p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECOND SECTION: WHAT WE DO */}
      <section className="section section--whatwedo" ref={whatWeDoRef}>
        <motion.div
          className="container whatwedo"
          initial="hidden"
          animate={whatWeDoInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.header
            className="whatwedo__header text-center mb-5"
            variants={itemVariants}
          >
            <motion.h2 className="whatwedo__title" variants={itemVariants}>
              HAVE A LOOK AT WHAT WE DO
            </motion.h2>
            <motion.p className="whatwedo__description" variants={itemVariants}>
              We specialize in providing tailored recruitment solutions that
              connect businesses with exceptional talent across diverse
              technology domains. From building high-performing teams to driving
              digital transformation, our focus is on delivering results that
              propel your business forward.
            </motion.p>
          </motion.header>
          <motion.div
            className="row g-4 whatwedo__grid mt-5 mb-3"
            variants={containerVariants}
          >
            {services.map((s, i) => (
              <div className="col-12 col-sm-6 col-lg-4" key={i}>
                <motion.div
                  className="work-card"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, boxShadow: "0 16px 38px rgba(0, 0, 0, 0.12)" }}
                >
                  <motion.div className="work-card__media" variants={itemVariants}>
                    <motion.img
                      src={s.img}
                      alt={s.alt}
                      className="work-card__img"
                      variants={itemVariants}
                      whileHover={{ scale: 1.1 }}
                    />
                  </motion.div>
                  <motion.h5 className="work-card__title" variants={itemVariants}>
                    {s.title}
                  </motion.h5>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* FOURTH SECTION: RECRUITMENT SOLUTIONS */}
      <section className="section section--recruitment" ref={recruitmentRef}>
        <motion.div
          className="container recruitment"
          initial="hidden"
          animate={recruitmentInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.header
            className="recruitment__header text-center mb-5"
            variants={itemVariants}
          >
            <motion.h2 className="recruitment__title" variants={itemVariants}>
              Recruitment Solutions
            </motion.h2>
          </motion.header>
          <motion.div
            className="row g-4 recruitment__grid mb-3"
            variants={containerVariants}
          >
            {recruitmentSolutions.map((item, idx) => (
              <div className="col-12 col-sm-6 col-lg-3" key={idx}>
                <motion.div
                  className="recruitment-card"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, boxShadow: "0 16px 38px rgba(0, 0, 0, 0.12)" }}
                >
                  <motion.div
                    className="recruitment-card__icon"
                    variants={itemVariants}
                    whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
                  >
                    <motion.img
                      src={item.icon}
                      alt={`${item.title} icon`}
                      variants={itemVariants}
                    />
                  </motion.div>
                  <motion.h5
                    className="recruitment-card__title"
                    variants={itemVariants}
                  >
                    {item.title}
                  </motion.h5>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* FIFTH SECTION: WHY CHOOSE US */}
      <section className="section section--choose mb-5" ref={chooseRef}>
        <motion.div
          className="container choose"
          initial="hidden"
          animate={chooseInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="choose__grid">
            <motion.div className="choose__heading mt-3" variants={itemVariants}>
              <motion.h1 className="choose__title" variants={itemVariants}>
                Why Choose Us
              </motion.h1>
            </motion.div>
            <motion.div
              className="choose__image-wrap"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <motion.img
                src={Choose}
                alt="Why Choose Us"
                className="choose__image"
                variants={itemVariants}
              />
            </motion.div>
            <motion.div
              className="choose__bulletbox mt-5"
              variants={containerVariants}
            >
              <ul className="choose__list">
                {[
                  "Round-the-Clock Global Support",
                  "98% Placement Success Rate",
                  "Access to 20,000+ Pre-Vetted IT Professionals",
                  "Speed of Hiring (e.g., Talent in 48 Hours)",
                  "Our Presence on Platforms: Upwork, Clutch, LinkedIn",
                ].map((item, index) => (
                  <motion.li key={index} variants={itemVariants}>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default Home;