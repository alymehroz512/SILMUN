import React, { useCallback, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSpring, animated as Animated, useTrail } from "react-spring";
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
  // Hero column animations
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
    {
      title: "SALESFORCE",
      img: SalesForce,
      alt: "Salesforce illustration",
    },
    {
      title: "SERVICE NOW",
      img: ServiceNow,
      alt: "Service Now illustration",
    },
    {
      title: "E-COMMERCE SITES",
      img: ECommerce,
      alt: "E-commerce sites illustration",
    },
    {
      title: "MERN STACK",
      img: WebDev,
      alt: "Web development illustration",
    },
    {
      title: "MOBILE APP DEVELOPMENT",
      img: MobileDev,
      alt: "Mobile app development illustration",
    },
    {
      title: ".Net DEVELOPMENT",
      img: GameDev,
      alt: "Game development illustration",
    },
    { title: "UI UX DESIGN", img: UIUXDev, alt: "UI/UX design illustration" },
    {
      title: "DEVOPS DEVELOPMENT",
      img: DevOps,
      alt: "DevOps development illustration",
    },
    {
      title: "ARTIFICIAL INTELLIGENCE",
      img: SQADev,
      alt: "Artificial Intelligence illustration",
    },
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

  const trails = useTrail(extraServices.length, {
    reset: showAll,
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: showAll ? 1 : 0, transform: showAll ? "translateY(0px)" : "translateY(50px)" },
    config: { tension: 200, friction: 20 },
  });

  const arrowProps = useSpring({
    loop: { reverse: true },
    from: { y: 0 },
    to: { y: 10 },
    config: { duration: 600 },
  });

  // Industries data with unique titles and descriptions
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

  // Recruitment Solutions (8 items)
  const recruitmentSolutions = [
    { title: "IT Staffing Services", icon: RS1 },
    { title: "Technical Talent Acquisition", icon: RS2 },
    { title: "Executive Search (CTO, CIO, etc.)", icon: RS3 },
    { title: "Contract & Remote Hiring", icon: RS4 },
    { title: "Freelance & Project-Based ", icon: RS5 },
    { title: "Staff Augmentation", icon: RS6 },
    { title: "Recruitment Process Outsourcing (RPO)", icon: RS7 },
    { title: "Offshore / Nearshore Hiring Solutions", icon: RS8 },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="section section--hero" style={{ backgroundImage: `url(${HomeHeroImage})` }}>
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
              links: {
                color: "#07FBFF",
                distance: 150,
                enable: true,
                opacity: 0.5,
                width: 1,
              },
              move: {
                enable: true,
                speed: 1.5,
                outModes: { default: "bounce" },
              },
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
              className="col-12 col-md-10 hero__col hero__col--content text-start"
            >
              <h1 className="hero__title text-uppercase mt-5">
                <span style={{ color: "#fff" }}>Empowering Businesses with <br /></span>{" "} 
                <span className="hero__brand">
                  <TypeAnimation
                    sequence={["Exceptional Talent", 2000, "", 1000]}
                    wrapper="span"
                    cursor={true}
                    repeat={Infinity}
                    style={{ color: "#07FBFF"}}
                  />
                </span>
              </h1>
              <p className="hero__subtitle w-75">
                We deliver specialized talent across diverse technology domains,
                helping organizations build the teams that turn vision into
                reality.
              </p>
              <div className="hero__keywords d-flex align-items-center gap-2 flex-wrap flex-lg-nowrap">
                <span className="hero__badge" style={{ marginTop: "-3px", color: "#fff" }}>
                  INNOVATIVE
                </span>
                <div className="vr hero__vr d-none d-sm-inline-block" style={{ backgroundColor: "#07FBFF" }}></div>
                <span className="hero__badge" style={{ marginTop: "-3px", color: "#fff" }}>
                  RELIABLE
                </span>
                <div className="vr hero__vr d-none d-sm-inline-block" style={{ backgroundColor: "#07FBFF" }}></div>
                <span className="hero__badge" style={{ marginTop: "-3px", color: "#fff" }}>
                  EFFICIENT
                </span>
                <div className="vr hero__vr d-none d-sm-inline-block" style={{ backgroundColor: "#07FBFF" }}></div>
                <span className="hero__badge" style={{ marginTop: "-3px", color: "#fff" }}>
                  COST EFFECTIVE
                </span>
              </div>
              <div className="hero__actions">
                <Link to="/contact" className="btn btn--outline text-uppercase">
                  get in touch
                </Link>
              </div>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* FIRST SECTION */}
      <section className="section section--first mt-5 mb-5">
        <div className="container first">
          <header className="first__header">
            <h1 className="first__eyebrow">WHO WE ARE</h1>
            <p className="first__lead">
              We are a trusted recruitment partner helping businesses secure the
              right talent to excel in the digital era. With expertise across
              multiple technology domains, we match organizations with skilled
              professionals who bring innovation, agility, and results. Besides
              Being a service provider we specialize in providing tailored
              solutions.
            </p>
          </header>
          <div className="first__sec">
            <div className="row g-4 first__split p-2 mt-2 mb-2">
              <div className="col-12 col-lg-6 mb-2">
                <div className="first__panel first__panel--left">
                  <p className="first__subheading">
                    Solution for your Business
                  </p>
                  <h3 className="first__title-lg">
                    Strategic Solutions for Optimized Growth
                  </h3>
                </div>
              </div>
              <div className="col-12 col-lg-6 mb-2">
                <div className="first__panel first__panel--right">
                  <p className="first__statement">
                    Our recruitment solutions are designed to meet the unique
                    needs of your business. With a focus on long-term success,
                    we ensure seamless integration of professionals who drive
                    innovation and deliver results.
                  </p>
                </div>
              </div>
            </div>
            <div className="row g-4 first__cards mt-2">
              <div className="col-12 col-md-4">
                <div className="first-card text-start">
                  <div className="first-card__icon">
                    <img
                      src={FirstSectionCardImg}
                      alt="First section card image"
                      className="card-img img-fluid"
                    />
                  </div>
                  <h4 className="first-card__title mt-1">
                    Best Business Solution
                  </h4>
                  <p className="first-card__text">
                    Aligning exceptional talent with your business objectives to
                    create sustainable, high-impact solutions. We deliver
                    recruitment strategies that seamlessly integrate into your
                    operations, ensuring measurable value and long-term
                    strength.
                  </p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="first-card text-start">
                  <div className="first-card__icon">
                    <img
                      src={FirstSectionCardImg2}
                      alt="Second section card image"
                      className="card-img img-fluid"
                    />
                  </div>
                  <h4 className="first-card__title">
                    Business Growth Planning
                  </h4>
                  <p className="first-card__text">
                    Guiding your organization toward growth through strategic
                    talent placement and technology expertise. Our approach
                    empowers you to seize opportunities, enhance capabilities,
                    and remain adaptable in an evolving market.
                  </p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="first-card text-start">
                  <div className="first-card__icon">
                    <img
                      src={FirstSectionCardImg3}
                      alt="Third section card image"
                      className="card-img img-fluid"
                    />
                  </div>
                  <h4 className="first-card__title">Search Optimization</h4>
                  <p className="first-card__text">
                    Optimizing the recruitment lifecycle with precision sourcing
                    to secure the right talent every time. Leveraging advanced
                    analytics and industry insights, we accelerate hiring and
                    ensure exceptional talent retention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THIRD SECTION: INDUSTRIES WE SERVE */}
      <section className="section section--industries">
        <div className="container industries">
          <div className="row align-items-start">
            <div className="col-12 col-lg-6">
              <h1 className="industries__title" style={{ color: "#222222", marginTop: '55px' }}>
                Industries We Serve
              </h1>
            </div>
            <div className="col-12 col-lg-6 mt-4 mt-lg-0">
              <p
                className="industries__description"
                style={{ color: "#6C6C6C" }}
              >
                At Silmun, we partner with a wide range of industries, providing
                tailored recruitment and technology solutions that foster growth
                and innovation. By collaborating closely with each sector, we
                leverage our expertise to streamline hiring processes, enhance
                operational capabilities, and drive sustainable success.
              </p>
            </div>
          </div>
          <div className="industries__carousel mt-5 mb-5" ref={emblaRef}>
            <div className="industries__carousel-container">
              {industries.map((industry, i) => (
                <div className="industries__carousel-slide" key={i}>
                  <div
                    className="industries__item"
                    style={{ backgroundImage: `url(${industry.image})` }}
                  >
                    <div className="industries__item-content">
                      <h3 className="industries__item-title">
                        {industry.name}
                      </h3>
                      <p className="industries__item-text">
                        {industry.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="industries__controls mx-3">
            <button
              onClick={scrollPrev}
              className="btn industries__btn text-center text-white"
              style={{ backgroundColor: "#234756" }}
            >
              <FaChevronLeft className="industries__icon" />
            </button>
            <button
              onClick={scrollNext}
              className="btn industries__btn text-center text-white"
              style={{ backgroundColor: "#234756" }}
            >
              <FaChevronRight className="industries__icon" />
            </button>
          </div>
        </div>
      </section>

      {/* SECOND SECTION: WHAT WE DO */}
      <section className="section section--whatwedo">
        <div className="container whatwedo">
          <header className="whatwedo__header text-center mb-5">
            <h2 className="whatwedo__title">HAVE A LOOK AT WHAT WE DO</h2>
            <p className="whatwedo__description">
              We specialize in providing tailored recruitment solutions that
              connect businesses with exceptional talent across diverse
              technology domains. From building high-performing teams to driving
              digital transformation, our focus is on delivering results that
              propel your business forward.
            </p>
          </header>
          <div className="row g-4 whatwedo__grid mt-5">
            {services.slice(0, 6).map((s, i) => (
              <div className="col-12 col-sm-6 col-lg-4" key={i}>
                <div className="work-card">
                  <div className="work-card__media">
                    <img src={s.img} alt={s.alt} className="work-card__img" />
                  </div>
                  <h5 className="work-card__title">{s.title}</h5>
                </div>
              </div>
            ))}
          </div>
          {isMounted && (
            <Animated.div style={{ overflow: 'hidden', ...heightProps}}>
              <div className="row g-4 mt-1">
                {extraServices.map((s, i) => (
                  <div className="col-12 col-sm-6 col-lg-4" key={i + 6}>
                    <Animated.div style={trails[i]}>
                      <div className="work-card">
                        <div className="work-card__media">
                          <img src={s.img} alt={s.alt} className="work-card__img" />
                        </div>
                        <h5 className="work-card__title">{s.title}</h5>
                      </div>
                    </Animated.div>
                  </div>
                ))}
              </div>
            </Animated.div>
          )}
          <div className="whatwedo__controls text-center mt-4">
            {!showAll && (
              <button
                onClick={() => setShowAll(true)}
                className="btn whatwedo__btn text-center"
                style={{ color: "#7797A4" }}
              >
                <Animated.span
                  style={{
                    display: 'inline-block',
                    transform: arrowProps.y.to(y => `translateY(${y}px)`),
                  }}
                >
                  <FaChevronDown className="whatwedo__icon" />
                </Animated.span>
              </button>
            )}
            {showAll && (
              <button
                onClick={() => setShowAll(false)}
                className="btn whatwedo__btn text-center"
                style={{ color: "#7797A4" }}
              >
                <Animated.span
                  style={{
                    display: 'inline-block',
                    transform: arrowProps.y.to(y => `translateY(${-y}px)`),
                  }}
                >
                  <FaChevronUp className="whatwedo__icon" />
                </Animated.span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* FOURTH SECTION: RECRUITMENT SOLUTIONS */}
      <section className="section section--recruitment">
        <div className="recruitment container">
          <header className="recruitment__header text-center mb-5">
            <h2 className="recruitment__title">Recruitment Solutions</h2>
          </header>

          <div className="row g-4 recruitment__grid mb-3">
            {recruitmentSolutions.map((item, idx) => (
              <div className="col-12 col-sm-6 col-lg-3" key={idx}>
                <div className="recruitment-card">
                  <div className="recruitment-card__icon">
                    <img src={item.icon} alt={`${item.title} icon`} />
                  </div>
                  <h5 className="recruitment-card__title">{item.title}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIFTH SECTION: WHY CHOOSE US */}
      <section className="section section--choose mb-5">
        <div className="choose container">
          <div className="choose__grid">
            {/* Heading */}
            <div className="choose__heading mt-3">
              <h1 className="choose__title">Why Choose Us</h1>
            </div>

            {/* Image */}
            <div className="choose__image-wrap">
              <img src={Choose} alt="Why Choose Us" className="choose__image" />
            </div>

            {/* Bullets */}
            <div className="choose__bulletbox mt-5">
              <ul className="choose__list">
                <li>Round-the-Clock Global Support</li>
                <li>98% Placement Success Rate</li>
                <li>Access to 20,000+ Pre-Vetted IT Professionals</li>
                <li>Speed of Hiring (e.g., Talent in 48 Hours)</li>
                <li>Our Presence on Platforms: Upwork, Clutch, LinkedIn</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;