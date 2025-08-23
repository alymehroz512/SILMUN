import React, { useCallback, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useSpring, animated as Animated } from "react-spring";
import { motion, useInView } from "framer-motion";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { TypeAnimation } from "react-type-animation";
import useEmblaCarousel from "embla-carousel-react";
import { FaChevronLeft, FaChevronRight, FaChevronDown, FaChevronUp } from "react-icons/fa";
import "../styles/Home.css";
import HomeHeroImage from '../assets/home/heroSection.png';

// Local images for the second section
import SalesForce from '../assets/home/SalesForce.svg';
import ServiceNow from '../assets/home/ServiceNow.svg';
import ECommerce from '../assets/home/E-Commerce.svg';
import WebDev from "../assets/home/WebDev.svg";
import MobileDev from "../assets/home/MobileDev.svg";
import GameDev from "../assets/home/GamingDev.svg";
import UIUXDev from "../assets/home/UIUXDev.svg";
import DevOps from "../assets/home/DevOps.svg";
import SQADev from "../assets/home/SQA.svg";

// Local images for the first section cards
import FirstSectionCardImg from "../assets/home/FirstSectionCardImg.svg";
import FirstSectionCardImg2 from "../assets/home/FirstSectionCardImg2.svg";
import FirstSectionCardImg3 from "../assets/home/FirstSectionCardImg3.svg";

// Local images for the industries carousel
import CarouselImage1 from "../assets/home/CarouselImage1.png";
import CarouselImage2 from "../assets/home/CarouselImage2.png";
import CarouselImage3 from "../assets/home/CarouselImage3.png";
import CarouselImage4 from "../assets/home/CarouselImage4.png";
import CarouselImage5 from "../assets/home/CarouselImage1.png";
import CarouselImage6 from "../assets/home/CarouselImage2.png";
import CarouselImage7 from "../assets/home/CarouselImage3.png";
import CarouselImage8 from "../assets/home/CarouselImage4.png";

// Recruitment Solutions icons (SVGs)
import RS1 from "../assets/home/RS1.svg";
import RS2 from "../assets/home/RS2.svg";
import RS3 from "../assets/home/RS3.svg";
import RS4 from "../assets/home/RS4.svg";
import RS5 from "../assets/home/RS5.svg";
import RS6 from "../assets/home/RS6.svg";
import RS7 from "../assets/home/RS7.svg";
import RS8 from "../assets/home/RS8.svg";

// Why Choose Us image
import Choose from "../assets/home/Choose.svg";

function Home() {
  // Hero column animations (retained react spring for hero)
  const heroSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 200,
  });

  // tsParticles init
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  // What We Do (cards data)
  const services = [
    { title: "SALESFORCE", img: SalesForce, alt: "Salesforce illustration" },
    { title: "SERVICE NOW", img: ServiceNow, alt: "Service Now illustration" },
    { title: "E-COMMERCE SITES", img: ECommerce, alt: "E-commerce sites illustration" },
    { title: "MERN STACK", img: WebDev, alt: "Web development illustration" },
    { title: "MOBILE APP DEVELOPMENT", img: MobileDev, alt: "Mobile app development illustration" },
    { title: ".Net DEVELOPMENT", img: GameDev, alt: "Game development illustration" },
    { title: "UI UX DESIGN", img: UIUXDev, alt: "UI/UX design illustration" },
    { title: "DEVOPS DEVELOPMENT", img: DevOps, alt: "DevOps development illustration" },
    { title: "ARTIFICIAL INTELLIGENCE", img: SQADev, alt: "Artificial Intelligence illustration" },
  ];

  // State for showing all cards
  const [showAll, setShowAll] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [extraHeight, setExtraHeight] = useState(400);

  const extraServices = services.slice(6);

  useEffect(() => {
    const updateHeight = () => {
      if (window.innerWidth >= 992) {
        setExtraHeight(400); // lg screens: 3 cards in one row
      } else if (window.innerWidth >= 576) {
        setExtraHeight(700); // sm screens: 2 cards per row
      } else {
        setExtraHeight(1000); // xs screens: 1 card per row
      }
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  useEffect(() => {
    if (showAll) {
      setIsMounted(true);
    }
  }, [showAll]);

  const heightProps = useSpring({
    maxHeight: showAll ? extraHeight : 0,
    config: { tension: 120, friction: 14 },
    onRest: () => {
      if (!showAll) {
        setIsMounted(false);
      }
    },
  });

  // Framer Motion animation variants
  const leftToRight = {
    hidden: { opacity: 0, x: -100, filter: "blur(5px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  const rightToLeft = {
    hidden: { opacity: 0, x: 100, filter: "blur(5px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  const topToBottom = {
    hidden: { opacity: 0, y: -100, filter: "blur(5px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  const bottomToTop = {
    hidden: { opacity: 0, y: 100, filter: "blur(5px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  // Refs for in-view detection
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

  // Industries data
  const industries = [
    {
      name: "Healthcare Services",
      image: CarouselImage1,
      description: "Providing innovative solutions to enhance patient care, streamline operations, and improve overall healthcare outcomes across the industry.",
    },
    {
      name: "FinTech & Banking",
      image: CarouselImage2,
      description: "Offering advanced technology solutions that improve security, efficiency, and customer experience in the financial and banking sectors.",
    },
    {
      name: "E-Commerce & Retail",
      image: CarouselImage3,
      description: "Delivering end-to-end e-commerce solutions, from custom storefronts to secure payment systems, for a seamless online shopping experience.",
    },
    {
      name: "Edu. Techs & E-learning",
      image: CarouselImage4,
      description: "Creating scalable, technology-driven platforms that enhance learning engagement, accessibility, and educational outcomes across all sectors.",
    },
    {
      name: "Logistics & Supply Chain",
      image: CarouselImage5,
      description: "Streamlining logistics and supply chain operations with technology-driven solutions for improved efficiency, visibility, and performance.",
    },
    {
      name: "CRM Services",
      image: CarouselImage6,
      description: "Offering CRM solutions with Salesforce and ServiceNow to automate workflows, optimize customer relationships, and drive business efficiency.",
    },
    {
      name: "Startups & SMBs",
      image: CarouselImage7,
      description: "Providing scalable solutions, strategic planning, and technology to foster the growth and long-term success of startups and SMBs.",
    },
    {
      name: "AI Driven Solutions",
      image: CarouselImage8,
      description: "Leveraging AI technology to optimize business operations with data-driven insights, automation, and intelligent decision-making for growth.",
    },
  ];

  // Embla Carousel hook
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    slidesToScroll: 1,
    align: "start",
  });

  // Carousel navigation
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Recruitment Solutions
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

  // Keywords for the hero section
  const keywords = ["INNOVATIVE", "RELIABLE", "EFFICIENT", "COST EFFECTIVE"];

  return (
    <>
      {/* HERO SECTION */}
      <motion.section
        className="section section--hero"
        style={{ backgroundImage: `url(${HomeHeroImage})` }}
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={leftToRight}
      >
        <Particles
          id="tsparticles"
          init={particlesInit}
          className="hero__particles"
          options={{
            fullScreen: { enable: false },
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
                resize: true,
              },
              modes: { repulse: { distance: 100, duration: 0.4 } },
            },
            particles: {
              color: { value: "#07FBFF" },
              links: { color: "#07FBFF", distance: 150, enable: true, opacity: 0.5, width: 1 },
              move: { enable: true, speed: 1.5, outModes: { default: "bounce" } },
              number: { value: 50, density: { enable: true, area: 800 } },
              opacity: { value: 0.5 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 5 } },
            },
            detectRetina: true,
          }}
        />
        <div className="container hero">
          <div className="row justify-content-start hero__row mt-5 mb-5">
            <Animated.div
              style={heroSpring}
              className="col-12 col-md-12 hero__col hero__col--content text-start"
            >
              <motion.h1 className="hero__title text-uppercase mt-5" variants={leftToRight}>
                <span style={{ color: "#fff" }}>Empowering Businesses with <br /></span>{" "}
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
              <motion.p className="hero__subtitle w-75" variants={rightToLeft}>
                We deliver specialized talent across diverse technology domains,
                helping organizations build the teams that turn vision into reality.
              </motion.p>
              <motion.div className="hero__keywords" variants={topToBottom}>
                <div className="hero__keywords-inline d-none d-sm-flex align-items-center gap-2 flex-wrap flex-lg-nowrap">
                  {keywords.map((keyword, index) => (
                    <React.Fragment key={index}>
                      <span className="hero__badge" style={{ marginTop: "-3px", color: "#fff" }}>
                        {keyword}
                      </span>
                      {index < keywords.length - 1 && (
                        <div className="vr hero__vr" style={{ backgroundColor: "#07FBFF" }}></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <ul className="hero__keywords-list d-sm-none list-unstyled">
                  {keywords.map((keyword, index) => (
                    <li key={index} className="hero__badge">{keyword}</li>
                  ))}
                </ul>
              </motion.div>
              <motion.div className="hero__actions" variants={bottomToTop}>
                <Link to="/contact" className="btn btn--outline text-uppercase">
                  get in touch
                </Link>
              </motion.div>
            </Animated.div>
          </div>
        </div>
      </motion.section>

      {/* FIRST SECTION */}
      <motion.section
        className="section section--first mt-5 mb-5"
        ref={firstSectionRef}
        initial="hidden"
        animate={firstSectionInView ? "visible" : "hidden"}
        variants={leftToRight}
      >
        <div className="container first">
          <motion.header className="first__header" variants={leftToRight}>
            <motion.h1 className="first__eyebrow" variants={leftToRight}>
              WHO WE ARE
            </motion.h1>
            <motion.p className="first__lead" variants={rightToLeft}>
              We are a trusted recruitment partner helping businesses secure the
              right talent to excel in the digital era. With expertise across
              multiple technology domains, we match organizations with skilled
              professionals who bring innovation, agility, and results. Besides
              being a service provider we specialize in providing tailored solutions.
            </motion.p>
          </motion.header>
          <motion.div className="first__sec" variants={topToBottom}>
            <div className="row g-4 first__split p-2 mt-2 mb-2">
              <div className="col-12 col-lg-6 mb-2">
                <motion.div className="first__panel first__panel--left" variants={leftToRight}>
                  <motion.p className="first__subheading" variants={leftToRight}>
                    Solution for your Business
                  </motion.p>
                  <motion.h3 className="first__title-lg" variants={leftToRight}>
                    Strategic Solutions for Optimized Growth
                  </motion.h3>
                </motion.div>
              </div>
              <div className="col-12 col-lg-6 mb-2">
                <motion.div className="first__panel first__panel--right" variants={rightToLeft}>
                  <motion.p className="first__statement" variants={rightToLeft}>
                    Our recruitment solutions are designed to meet the unique
                    needs of your business. With a focus on long-term success,
                    we ensure seamless integration of professionals who drive
                    innovation and deliver results.
                  </motion.p>
                </motion.div>
              </div>
            </div>
            <div className="row g-4 first__cards mt-2">
              {[
                {
                  img: FirstSectionCardImg,
                  title: "Best Business Solution",
                  text: "Aligning exceptional talent with your business objectives to create sustainable, high-impact solutions. We deliver recruitment strategies that seamlessly integrate into your operations, ensuring measurable value and long-term strength.",
                },
                {
                  img: FirstSectionCardImg2,
                  title: "Business Growth Planning",
                  text: "Guiding your organization toward growth through strategic talent placement and technology expertise. Our approach empowers you to seize opportunities, enhance capabilities, and remain adaptable in an evolving market.",
                },
                {
                  img: FirstSectionCardImg3,
                  title: "Search Optimization",
                  text: "Optimizing the recruitment lifecycle with precision sourcing to secure the right talent every time. Leveraging advanced analytics and industry insights, we accelerate hiring and ensure exceptional talent retention.",
                },
              ].map((card, index) => (
                <div className="col-12 col-md-4" key={index}>
                  <motion.div className="first-card text-start" variants={topToBottom}>
                    <div className="first-card__icon">
                      <img src={card.img} alt={`Card image ${index + 1}`} className="card-img img-fluid" />
                    </div>
                    <motion.h4 className="first-card__title mt-1" variants={leftToRight}>
                      {card.title}
                    </motion.h4>
                    <motion.p className="first-card__text" variants={rightToLeft}>
                      {card.text}
                    </motion.p>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* THIRD SECTION: INDUSTRIES WE SERVE */}
      <motion.section
        className="section section--industries"
        ref={industriesRef}
        initial="hidden"
        animate={industriesInView ? "visible" : "hidden"}
        variants={leftToRight}
      >
        <div className="container industries">
          <div className="row align-items-start">
            <div className="col-12 col-lg-6">
              <motion.h1
                className="industries__title"
                style={{ color: "#222222", marginTop: '55px' }}
                variants={leftToRight}
              >
                Industries We Serve
              </motion.h1>
            </div>
            <div className="col-12 col-lg-6 mt-4 mt-lg-0">
              <motion.p className="industries__description" style={{ color: "#6C6C6C" }} variants={rightToLeft}>
                At Silmun, we partner with a wide range of industries, providing
                tailored recruitment and technology solutions that foster growth
                and innovation. By collaborating closely with each sector, we
                leverage our expertise to streamline hiring processes, enhance
                operational capabilities, and drive sustainable success.
              </motion.p>
            </div>
          </div>
          <div className="industries__carousel mt-5 mb-5" ref={emblaRef}>
            <div className="industries__carousel-container">
              {industries.map((industry, i) => (
                <motion.div
                  className="industries__carousel-slide"
                  key={i}
                  initial="hidden"
                  animate={industriesInView ? "visible" : "hidden"}
                  variants={bottomToTop}
                >
                  <div className="industries__item" style={{ backgroundImage: `url(${industry.image})` }}>
                    <motion.div className="industries__item-content" variants={bottomToTop}>
                      <motion.h3 className="industries__item-title" variants={leftToRight}>
                        {industry.name}
                      </motion.h3>
                      <motion.p className="industries__item-text" variants={rightToLeft}>
                        {industry.description}
                      </motion.p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div className="industries__controls mx-3" variants={bottomToTop}>
            <motion.button
              onClick={scrollPrev}
              className="btn industries__btn text-center text-white"
              style={{ backgroundColor: "#234756" }}
              variants={leftToRight}
            >
              <FaChevronLeft className="industries__icon" />
            </motion.button>
            <motion.button
              onClick={scrollNext}
              className="btn industries__btn text-center text-white"
              style={{ backgroundColor: "#234756" }}
              variants={rightToLeft}
            >
              <FaChevronRight className="industries__icon" />
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* SECOND SECTION: WHAT WE DO */}
      <motion.section
        className="section section--whatwedo"
        ref={whatWeDoRef}
        initial="hidden"
        animate={whatWeDoInView ? "visible" : "hidden"}
        variants={leftToRight}
      >
        <div className="container whatwedo">
          <motion.header className="whatwedo__header text-center mb-5" variants={leftToRight}>
            <motion.h2 className="whatwedo__title" variants={leftToRight}>
              HAVE A LOOK AT WHAT WE DO
            </motion.h2>
            <motion.p className="whatwedo__description" variants={rightToLeft}>
              We specialize in providing tailored recruitment solutions that
              connect businesses with exceptional talent across diverse
              technology domains. From building high-performing teams to driving
              digital transformation, our focus is on delivering results that
              propel your business forward.
            </motion.p>
          </motion.header>
          <div className="row g-4 whatwedo__grid mt-5">
            {services.slice(0, 6).map((s, i) => (
              <div className="col-12 col-sm-6 col-lg-4" key={i}>
                <motion.div className="work-card" variants={topToBottom}>
                  <motion.div className="work-card__media" variants={topToBottom}>
                    <img src={s.img} alt={s.alt} className="work-card__img" />
                  </motion.div>
                  <motion.h5 className="work-card__title" variants={leftToRight}>
                    {s.title}
                  </motion.h5>
                </motion.div>
              </div>
            ))}
          </div>
          {isMounted && (
            <Animated.div style={{ overflow: 'hidden', ...heightProps }}>
              <div className="row g-4 mt-1">
                {extraServices.map((s, i) => (
                  <div className="col-12 col-sm-6 col-lg-4" key={i + 6}>
                    <Animated.div>
                      <motion.div className="work-card" variants={topToBottom}>
                        <motion.div className="work-card__media" variants={topToBottom}>
                          <img src={s.img} alt={s.alt} className="work-card__img" />
                        </motion.div>
                        <motion.h5 className="work-card__title" variants={leftToRight}>
                          {s.title}
                        </motion.h5>
                      </motion.div>
                    </Animated.div>
                  </div>
                ))}
              </div>
            </Animated.div>
          )}
          <motion.div className="whatwedo__controls text-center mt-4" variants={bottomToTop}>
            {!showAll && (
              <motion.button
                onClick={() => setShowAll(true)}
                className="btn whatwedo__btn text-center"
                style={{ color: "#7797A4" }}
                variants={bottomToTop}
              >
                <Animated.span style={{ display: 'inline-block' }}>
                  <FaChevronDown className="whatwedo__icon" />
                </Animated.span>
              </motion.button>
            )}
            {showAll && (
              <motion.button
                onClick={() => setShowAll(false)}
                className="btn whatwedo__btn text-center"
                style={{ color: "#7797A4" }}
                variants={bottomToTop}
              >
                <Animated.span style={{ display: 'inline-block' }}>
                  <FaChevronUp className="whatwedo__icon" />
                </Animated.span>
              </motion.button>
            )}
          </motion.div>
        </div>
      </motion.section>

      {/* FOURTH SECTION: RECRUITMENT SOLUTIONS */}
      <motion.section
        className="section section--recruitment"
        ref={recruitmentRef}
        initial="hidden"
        animate={recruitmentInView ? "visible" : "hidden"}
        variants={leftToRight}
      >
        <div className="container recruitment">
          <motion.header className="recruitment__header text-center mb-5" variants={leftToRight}>
            <motion.h2 className="recruitment__title" variants={leftToRight}>
              Recruitment Solutions
            </motion.h2>
          </motion.header>
          <div className="row g-4 recruitment__grid mb-3">
            {recruitmentSolutions.map((item, idx) => (
              <div className="col-12 col-sm-6 col-lg-3" key={idx}>
                <motion.div className="recruitment-card" variants={topToBottom}>
                  <motion.div className="recruitment-card__icon" variants={topToBottom}>
                    <img src={item.icon} alt={`${item.title} icon`} />
                  </motion.div>
                  <motion.h5 className="recruitment-card__title" variants={leftToRight}>
                    {item.title}
                  </motion.h5>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FIFTH SECTION: WHY CHOOSE US */}
      <motion.section
        className="section section--choose mb-5"
        ref={chooseRef}
        initial="hidden"
        animate={chooseInView ? "visible" : "hidden"}
        variants={leftToRight}
      >
        <div className="container choose">
          <div className="choose__grid">
            <motion.div className="choose__heading mt-3" variants={leftToRight}>
              <motion.h1 className="choose__title" variants={leftToRight}>
                Why Choose Us
              </motion.h1>
            </motion.div>
            <motion.div className="choose__image-wrap" variants={rightToLeft}>
              <motion.img src={Choose} alt="Why Choose Us" className="choose__image" variants={rightToLeft} />
            </motion.div>
            <motion.div className="choose__bulletbox mt-5" variants={topToBottom}>
              <ul className="choose__list">
                {[
                  "Round-the-Clock Global Support",
                  "98% Placement Success Rate",
                  "Access to 20,000+ Pre-Vetted IT Professionals",
                  "Speed of Hiring (e.g., Talent in 48 Hours)",
                  "Our Presence on Platforms: Upwork, Clutch, LinkedIn",
                ].map((item, index) => (
                  <motion.li key={index} variants={bottomToTop}>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}

export default Home;