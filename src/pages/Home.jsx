import React, { useCallback } from "react";
import { Link } from "react-router-dom";
import { useSpring, animated as Animated } from "react-spring";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { TypeAnimation } from "react-type-animation";
import useEmblaCarousel from "embla-carousel-react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "../styles/Home.css";

// Local images for the second section
import WebDev from "../assets/home/WebDev.svg";
import MobileDev from "../assets/home/MobileDev.svg";
import GameDev from "../assets/home/GamingDev.svg";
import UIUXDev from "../assets/home/UIUXDev.svg";
import DevOps from "../assets/home/DevOps.svg";
import SQADev from "../assets/home/SQA.svg";
import HeroPageVideo from "../assets/home/heroPagevideo.mp4";

// Local images for the first section cards
import FirstSectionCardImg from "../assets/home/FirstSectionCardImg.svg";
import FirstSectionCardImg2 from "../assets/home/FirstSectionCardImg2.svg";
import FirstSectionCardImg3 from "../assets/home/FirstSectionCardImg3.svg";

// Local images for the industries carousel
import CarouselImage1 from "../assets/home/CarouselImage1.svg";
import CarouselImage2 from "../assets/home/CarouselImage2.svg";
import CarouselImage3 from "../assets/home/CarouselImage3.svg";
import CarouselImage4 from "../assets/home/CarouselImage4.svg";
import CarouselImage5 from "../assets/home/CarouselImage5.svg";
import CarouselImage6 from "../assets/home/CarouselImage6.svg";
import CarouselImage7 from "../assets/home/CarouselImage7.svg";
import CarouselImage8 from "../assets/home/CarouselImage8.svg";

/* === Recruitment Solutions icons (SVGs) === */
import RS1 from "../assets/home/RS1.svg";
import RS2 from "../assets/home/RS2.svg";
import RS3 from "../assets/home/RS3.svg";
import RS4 from "../assets/home/RS4.svg";
import RS5 from "../assets/home/RS5.svg";
import RS6 from "../assets/home/RS6.svg";
import RS7 from "../assets/home/RS7.svg";
import RS8 from "../assets/home/RS8.svg";

/* === Why Choose Us image === */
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
    { title: "WEB DEVELOPMENT", img: WebDev, alt: "Web development illustration" },
    { title: "MOBILE APP DEVELOPMENT", img: MobileDev, alt: "Mobile app development illustration" },
    { title: "GAME DEVELOPMENT", img: GameDev, alt: "Game development illustration" },
    { title: "UI UX DESIGN", img: UIUXDev, alt: "UI/UX design illustration" },
    { title: "DEVOPS DEVELOPMENT", img: DevOps, alt: "DevOps development illustration" },
    { title: "SOFTWARE QUALITY ASSURANCE", img: SQADev, alt: "Software quality assurance illustration" },
  ];

  // Industries data
  const industries = [
    { name: "Healthcare", image: CarouselImage1 },
    { name: "FinTech & Banking", image: CarouselImage2 },
    { name: "E-Commerce & Retail", image: CarouselImage3 },
    { name: "EdTech & E-learning", image: CarouselImage4 },
    { name: "E-commerce", image: CarouselImage5 },
    { name: "Education", image: CarouselImage6 },
    { name: "Automotive", image: CarouselImage7 },
    { name: "Media", image: CarouselImage8 },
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

  // === Recruitment Solutions (8 items) ===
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
      <section className="section section--hero">
        <video autoPlay loop muted className="hero__video">
          <source src={HeroPageVideo} type="video/mp4" />
        </video>
        <Particles
          id="tsparticles"
          init={particlesInit}
          className="hero__particles"
          options={{
            fullScreen: { enable: false },
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            interactivity: {
              events: { onHover: { enable: true, mode: "repulse" }, resize: true },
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
          <div
            className="row justify-content-start hero__row mt-5 mb-5"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
            }}
          >
            <Animated.div
              style={heroSpring}
              className="container-fluid hero__col hero__col--content text-start hero__content-overlay"
            >
              <h1 className="hero__title text-uppercase mt-5">
                Empowering Businesses with <br />{" "}
                <span className="hero__brand">
                  <TypeAnimation
                    sequence={["Exceptional Talent", 2000, "", 1000]}
                    wrapper="span"
                    cursor={true}
                    repeat={Infinity}
                  />
                </span>
              </h1>
              <p className="hero__subtitle">
                We deliver specialized talent across diverse technology
                domains, helping organizations build the teams that turn vision
                into reality.
              </p>
              <div className="hero__keywords d-flex align-items-center gap-2 flex-wrap flex-lg-nowrap">
                <span className="hero__badge" style={{ marginTop: "-3px" }}>INNOVATIVE</span>
                <div className="vr hero__vr d-none d-sm-inline-block"></div>
                <span className="hero__badge" style={{ marginTop: "-3px" }}>RELIABLE</span>
                <div className="vr hero__vr d-none d-sm-inline-block"></div>
                <span className="hero__badge" style={{ marginTop: "-3px" }}>EFFICIENT</span>
                <div className="vr hero__vr d-none d-sm-inline-block"></div>
                <span className="hero__badge" style={{ marginTop: "-3px" }}>COST EFFECTIVE</span>
              </div>
              <div className="hero__actions">
                <Link to="/contact" className="btn btn--outline">Contact Us</Link>
              </div>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* FIRST SECTION */}
      <section className="section section--first">
        <div className="container first">
          <header className="first__header">
            <h1 className="first__eyebrow">WHO WE ARE</h1>
            <p className="first__lead">
              We are a trusted recruitment partner helping businesses secure
              the right talent to excel in the digital era. With expertise
              across multiple technology domains, we match organizations with
              skilled professionals who bring innovation, agility, and results.
              Our mission is simple — connect great companies with great people.
            </p>
          </header>
          <div className="first__sec">
            <div className="row g-4 first__split p-2 mt-2 mb-2">
              <div className="col-12 col-lg-6 mb-2">
                <div className="first__panel first__panel--left">
                  <p className="first__subheading">Solution for your Business</p>
                  <h3 className="first__title-lg">Creating A Better Tech Solution</h3>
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
            <div className="row g-4 first__cards mt-5">
              <div className="col-12 col-md-4">
                <div className="first-card text-start">
                  <div className="first-card__icon">
                    <img src={FirstSectionCardImg} alt="First section card image" className="card-img img-fluid" />
                  </div>
                  <h4 className="first-card__title mt-1">Best Business Solution</h4>
                  <p className="first-card__text">
                    Guiding your organization toward measurable growth through
                    strategic talent placement and technology expertise. Our
                    approach empowers you to seize new opportunities, enhance
                    capabilities, and remain adaptable in an ever-changing
                    market landscape.
                  </p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="first-card text-start">
                  <div className="first-card__icon">
                    <img src={FirstSectionCardImg2} alt="Second section card image" className="card-img img-fluid" />
                  </div>
                  <h4 className="first-card__title">Business Growth Planning</h4>
                  <p className="first-card__text">
                    Guiding your organization toward measurable growth through
                    strategic talent placement and technology expertise. Our
                    approach empowers you to seize new opportunities, enhance
                    capabilities, and remain adaptable in an ever-changing
                    market landscape.
                  </p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="first-card text-start">
                  <div className="first-card__icon">
                    <img src={FirstSectionCardImg3} alt="Third section card image" className="card-img img-fluid" />
                  </div>
                  <h4 className="first-card__title">Search Optimization</h4>
                  <p className="first-card__text">
                    Optimizing the recruitment lifecycle with precision
                    sourcing methods to ensure you secure the right talent,
                    every time. By leveraging advanced analytics and industry
                    insights, we accelerate hiring while ensuring exceptional
                    talent retention.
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
              <h1 className="industries__title" style={{ color: "#222222" }}>
                Industries We Serve
              </h1>
              <div className="industries__controls mt-3">
                <button onClick={scrollPrev} className="btn industries__btn me-2 text-center text-white" style={{backgroundColor: "#234756"}}>
                  <FaChevronLeft className="industries__icon" />
                </button>
                <button onClick={scrollNext} className="btn industries__btn text-center text-white" style={{backgroundColor: "#234756"}}>
                  <FaChevronRight className="industries__icon" />
                </button>
              </div>
            </div>
            <div className="col-12 col-lg-6 mt-4 mt-lg-0">
              <p className="industries__description" style={{ color: "#6C6C6C" }}>
                Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem is simply free text quis bibendum. There are many variations of passages of available Lorem Ipsum. Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin.
              </p>
            </div>
          </div>
          <div className="industries__carousel mt-5 mb-5" ref={emblaRef}>
            <div className="industries__carousel-container">
              {industries.map((industry, i) => (
                <div className="industries__carousel-slide" key={i}>
                  <div className="industries__item" style={{ backgroundImage: `url(${industry.image})` }}>
                    <div className="industries__item-content">
                      <h3 className="industries__item-title">{industry.name}</h3>
                      <p className="industries__item-text">
                        We provide top-tier talent tailored to the unique needs of the {industry.name.toLowerCase()} sector.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION: WHAT WE DO */}
      <section className="section section--whatwedo">
        <div className="container whatwedo">
          <header className="whatwedo__header text-center mb-5">
            <h2 className="whatwedo__title">HAVE A LOOK AT WHAT WE DO</h2>
            <p className="whatwedo__description">
              We specialize in offering comprehensive recruitment solutions
              across a wide range of technology domains, ensuring that each
              client receives the right talent to meet their unique business
              needs. From web development to quality assurance, we cater to
              businesses seeking highly skilled professionals in various fields.
            </p>
          </header>
          <div className="row g-4 whatwedo__grid mt-5">
            {services.map((s, i) => (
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

      {/* FIFTH SECTION: WHY CHOOSE US (spacing + strict mobile order) */}
      <section className="section section--choose">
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
                <li>24/7 Global Support.</li>
                <li>98% Placement Success Rate.</li>
                <li>Access to 20,000+ Pre-Vetted IT Professionals.</li>
                <li>Speed of Hiring (e.g., Talent in 48 Hours).</li>
                <li>Our Presence on Platforms: Upwork, Clutch, LinkedIn.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
