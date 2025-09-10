import React, { useRef, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "../styles/Home.css";

import HomeHeroImage from "../assets/home/heroSection.png";

import CarouselImage1 from "../assets/home/CarouselImage1.png";
import CarouselImage2 from "../assets/home/CarouselImage2.png";
import CarouselImage3 from "../assets/home/CarouselImage3.png";
import CarouselImage4 from "../assets/home/CarouselImage4.png";
import CarouselImage5 from "../assets/home/CarouselImage5.png";
import CarouselImage6 from "../assets/home/CarouselImage6.png";
import CarouselImage7 from "../assets/home/CarouselImage7.png";
import CarouselImage8 from "../assets/home/CarouselImage8.png";

import OurPresence from "../assets/home/our-presence.png";
import Country1 from "../assets/home/Country1.jpg";
import Country2 from "../assets/home/Country2.jpg";
import Country3 from "../assets/home/Country3.jpg";
import Country4 from "../assets/home/Country4.png";
import Country5 from "../assets/home/Country5.png";
import Country6 from "../assets/home/Country6.png";

/* ===== SERVICES ICONS ===== */
import SF from "../assets/home/SF.svg";
import Figma from "../assets/home/Figma.png";
import SN from "../assets/home/SN.png";
import Net from "../assets/home/Net.png";
import Dops from "../assets/home/DevOps.png";
import AI from "../assets/home/AI.png";
import Ecom from "../assets/home/Ecom.png";
import MERN from "../assets/home/MERN.png";

function Home() {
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

  /* ===== SERVICES (logo ticker) ===== */
  const services = [
    { name: "Salesforce", img: SF, to: "/services/salesforce-services" },
    { name: "UI / UX", img: Figma, to: "/services/uiux-services" },
    { name: "ServiceNow", img: SN, to: "/services/servicenow-services" },
    { name: ".NET", img: Net, to: "/services/netdev-services" },
    { name: "DevOps", img: Dops, to: "/services/devops-services" },
    { name: "AI / ML", img: AI, to: "/services/ai-services" },
    { name: "E-commerce", img: Ecom, to: "/services/ecom-services" },
    { name: "MERN Stack", img: MERN, to: "/services/stack-services" }
  ];

  // ===== Anim variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.15 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.86, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
    },
  };
  const heroVariants = {
    hidden: { opacity: 0, scale: 0.9, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.12,
      },
    },
  };

  // Refs / inView
  const heroRef = useRef(null);
  const firstSectionRef = useRef(null);
  const industriesRef = useRef(null);

  const heroInView = useInView(heroRef, { once: false, margin: "-10% 0px" });
  const firstSectionInView = useInView(firstSectionRef, {
    once: false,
    margin: "-10% 0px",
  });
  const industriesInView = useInView(industriesRef, {
    once: false,
    margin: "-10% 0px",
  });

  // Parallax for hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // Embla auto scroll
  const autoScroll = useRef(
    AutoScroll({
      speed: 1.6,
      direction: "backward",
      stopOnMouseEnter: true,
      stopOnInteraction: false,
      startOnInit: true,
    })
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: true,
      skipSnaps: false,
      containScroll: "trimSnaps",
    },
    [autoScroll.current]
  );

  const handleNext = useCallback(() => {
    if (!emblaApi) return;
    autoScroll.current?.stop?.();
    emblaApi.scrollNext();
    autoScroll.current?.play &&
      setTimeout(() => autoScroll.current.play(), 400);
  }, [emblaApi]);

  const handlePrev = useCallback(() => {
    if (!emblaApi) return;
    autoScroll.current?.stop?.();
    emblaApi.scrollPrev();
    autoScroll.current?.play &&
      setTimeout(() => autoScroll.current.play(), 400);
  }, [emblaApi]);

  useEffect(() => {
    const plugin = autoScroll.current;
    if (!plugin?.play || !plugin?.stop) return;
    if (industriesInView) plugin.play();
    else plugin.stop();
  }, [industriesInView]);

  return (
    <>
      {/* ===== HERO (includes centered Services ticker, transparent) ===== */}
      <section
        className="home-section home-hero-section"
        style={{ backgroundImage: `url(${HomeHeroImage})` }}
        ref={heroRef}
      >
        <motion.div
          className="container-xxl home-hero"
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={heroVariants}
          style={{ y: parallaxY }}
        >
          <motion.div
            className="row justify-content-start home-hero__row g-3"
            variants={containerVariants}
          >
            <motion.div
              className="col-12 col-md-10 col-lg-9 home-hero__col text-start d-flex flex-column justify-content-center"
              variants={itemVariants}
            >
              <motion.h1
                className="home-hero__title text-uppercase"
                variants={itemVariants}
                style={{ marginTop: "7rem" }}
              >
                <span className="home-hero__title-light">
                  Empowering Businesses
                  <br />
                  with
                </span>{" "}
                <span className="home-hero__brand">
                  {/* Desktop/Tablet: improved typing animation (no cursor) */}
                  <span className="typefx d-none d-sm-inline">
                    <TypeAnimation
                      sequence={[
                        "Exceptional Talent",
                        1800,
                        "",
                        400,
                        "Elite Engineers",
                        1800,
                        "",
                        400,
                        "AI-Driven Teams",
                        1800,
                        "",
                        400,
                      ]}
                      speed={64} // smoother typing
                      deletionSpeed={68} // smoother backspace
                      preRenderFirstString // avoid initial blank flash
                      wrapper="span"
                      cursor={false} // Hides the (|) cursor
                      repeat={Infinity}
                    />
                  </span>

                  {/* Mobile: no typing effect, just clean static text */}
                  <span className="typefx-fallback d-inline d-sm-none">
                    Exceptional Talent
                  </span>
                </span>
              </motion.h1>

              <motion.p className="home-hero__subtitle" variants={itemVariants}>
                Discover how our blend of staffing and digital services creates
                practical solutions that drive efficiency and long-term growth.
              </motion.p>

              <motion.div
                className="home-hero__keywords"
                variants={containerVariants}
              >
                {/* Desktop / tablet inline */}
                <div className="home-hero__keywords-inline d-none d-sm-flex align-items-center gap-2 flex-wrap flex-lg-nowrap">
                  {[
                    "INNOVATIVE",
                    "RELIABLE",
                    "EFFICIENT",
                    "COST EFFECTIVE",
                  ].map((keyword, index) => (
                    <React.Fragment key={index}>
                      <motion.span
                        className="home-hero__badge"
                        variants={itemVariants}
                        style={{ marginTop: "-0.2rem" }}
                      >
                        {keyword}
                      </motion.span>
                      {index < 3 && (
                        <div
                          className="vr home-hero__vr"
                          style={{
                            width: "2px",
                            color: "#07fbff",
                            borderRadius: "2px",
                            boxShadow:
                              "0 0 10px rgba(7,251,255,.6), 0 0 2px rgba(7,251,255,.85) inset",
                          }}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
                {/* Mobile stacked */}
                <ul className="home-hero__keywords-list d-none list-unstyled mb-0">
                  {[
                    "INNOVATIVE",
                    "RELIABLE",
                    "EFFICIENT",
                    "COST EFFECTIVE",
                  ].map((keyword, index) => (
                    <motion.li
                      key={index}
                      className="home-hero__badge"
                      variants={itemVariants}
                    >
                      {keyword}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="home-hero__actions"
                variants={itemVariants}
              >
                <Link to="/contact" className="btn btn--outline text-uppercase">
                  get in touch
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
          {/* ===== SERVICES TICKER (centered, no tile bg) ===== */}
          <motion.section
            className="home-services-inline"
            variants={itemVariants}
          >
            <div className="home-services-panel">
              <div className="home-services__ticker">
                <div className="home-services__mask">
                  <div className="home-services__track">
                    {[...services, ...services].map((svc, i) => (
                      <Link
                        to={svc.to}
                        className="home-services__item mb-3"
                        key={i}
                        aria-label={svc.name}
                      >
                        <img
                          src={svc.img}
                          alt={svc.name}
                          className="home-services__logo"
                          loading="lazy"
                        />
                        <span className="home-services__label fw-light">
                          {svc.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
          {/* ===== /SERVICES TICKER ===== */}
        </motion.div>
      </section>

      {/* ===== OUR PRESENCE ===== */}
      <section
        className="home-section home-presence-section"
        ref={firstSectionRef}
        style={{ backgroundImage: `url(${OurPresence})` }}
      >
        <motion.div
          className="container-xxl home-presence"
          initial="hidden"
          animate={firstSectionInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.header
            className="home-presence__header text-center"
            variants={itemVariants}
          >
            <motion.h1 className="home-presence__title" variants={itemVariants}>
              OUR PRESENCE
            </motion.h1>
            <motion.p className="home-presence__lead" variants={itemVariants}>
              We are a trusted recruitment partner helping businesses secure the
              right talent to excel in the digital era. With expertise across
              multiple technology domains, we match organizations with skilled
              professionals who bring innovation, agility, and results. Besides
              being a service provider we specialize in providing tailored
              solutions.
            </motion.p>
          </motion.header>

          <motion.div
            className="home-presence__grid mt-4"
            variants={containerVariants}
          >
            {presence.map((country, index) => (
              <motion.div
                className="home-presence__item"
                key={index}
                variants={itemVariants}
              >
                <motion.div
                  className="home-presence__image-wrap"
                  variants={itemVariants}
                  whileHover={{ scale: 1.08, rotate: 3 }}
                >
                  <motion.img
                    src={country.img}
                    alt={country.alt}
                    className="home-presence__image"
                    loading="lazy"
                  />
                </motion.div>
                <motion.h5
                  className="home-presence__country"
                  variants={itemVariants}
                >
                  {country.name}
                </motion.h5>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ===== INDUSTRIES (Embla Carousel) ===== */}
      <section
        className="home-section home-industries-section"
        ref={industriesRef}
      >
        <motion.div
          className="container-xxl home-industries"
          initial="hidden"
          animate={industriesInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.header
            className="home-industries__header text-center"
            variants={itemVariants}
          >
            <motion.h1
              className="home-industries__title"
              variants={itemVariants}
            >
              Industries We Serve
            </motion.h1>
            <motion.p className="home-industries__desc" variants={itemVariants}>
              At Silmun, we provide tailored recruitment and technology
              solutions across industries, streamlining hiring and enhancing
              operations.
            </motion.p>
          </motion.header>

          <div className="home-industries__embla mt-3" ref={emblaRef}>
            <div className="home-industries__embla-container">
              {industries.map((industry, i) => (
                <div className="home-industries__slide" key={i}>
                  <div className="home-industries__card">
                    <div
                      className="home-industries__bg"
                      style={{ backgroundImage: `url(${industry.image})` }}
                    />
                    <div className="home-industries__content">
                      <h3 className="home-industries__name">{industry.name}</h3>
                      <p className="home-industries__text">
                        {industry.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="home-industries__controls">
            <button
              className="home-industries__btn"
              onClick={handlePrev}
              aria-label="Previous"
            >
              <FiChevronLeft className="home-industries__btn-icon" />
            </button>
            <button
              className="home-industries__btn"
              onClick={handleNext}
              aria-label="Next"
            >
              <FiChevronRight className="home-industries__btn-icon" />
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default Home;
