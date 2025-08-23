import React, { useCallback } from "react";
import { Link } from "react-router-dom";
import { useSpring, animated as Animated } from "@react-spring/web";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import "../styles/Services.css";
import HeroBackgroundImage from "../assets/services/serviceshero.png";
import ThirdSectionBackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import AIIcon from "../assets/services/CardIcon1.svg";
import DevOpsIcon from "../assets/services/CardIcon2.svg";
import SalesforceIcon from "../assets/services/CardIcon3.svg";
import ServiceNowIcon from "../assets/services/CardIcon4.svg";
import MERNIcon from "../assets/services/CardIcon5.svg";
import UIUXIcon from "../assets/services/CardIcon6.svg";
import DotNetIcon from "../assets/services/CardIcon7.svg";
import ECommerceIcon from "../assets/services/CardIcon8.svg";

function Services() {
  // Animation for the hero section
  const firstSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 200,
  });

  // Animation for the fourth section
  const thirdSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 800,
  });

  // tsParticles init
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="section section--first">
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
        <div
          className="first__background"
          style={{ backgroundImage: `url(${HeroBackgroundImage})` }}
        ></div>
        <div className="container first">
          <div className="row justify-content-start first__row mt-5 mb-5">
            <Animated.div
              style={firstSectionSpring}
              className="col-md-8 first__col first__col--content text-start"
            >
              <h1
                className="first__title text-capitalize mt-5"
                style={{ color: "#07FBFF" }}
              >
                Recruitment & Staffing Services
              </h1>
              <p
                className="hero__subtitle text-start mb-5"
                style={{ color: "#fff" }}
              >
                Our recruitment services deliver top-tier professionals across
                key technology domains, driving innovation and operational
                efficiency. We tailor our solutions to meet your unique needs,
                ensuring seamless project execution and long-term success.
              </p>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* FOURTH SECTION */}
      <section className="section section--about-third">
        <div
          className="third__background"
          style={{ backgroundImage: `url(${ThirdSectionBackgroundImage})` }}
        ></div>
        <div className="container">
          <Animated.div
            style={thirdSectionSpring}
            className="row justify-content-center mt-5 mb-5"
          >
            <div className="col-12 text-center">
              {/* <h2 className="about-third__title">
                Recruitment and Our Services
              </h2>
              <p className="about-third__description">
                Our recruitment services deliver top-tier professionals across
                key technology domains, driving innovation and operational
                efficiency. We tailor our solutions to meet your unique needs,
                ensuring seamless project execution and long-term success.
              </p> */}
            </div>
          </Animated.div>
          <div className="row justify-content-center mt-5 mb-5">
            <div className="col-12 position-relative">
              <div className="vertical-line"></div>
              <div
                className="about-third__card left"
                style={{ marginTop: "2rem", marginBottom: "2rem" }}
              >
                <div className="card-content">
                  <div className="card-header">
                    <div className="card-icon-heading">
                      <img src={AIIcon} alt="AI Icon" className="card-icon" />
                      <h3 className="card-subheading">AI</h3>
                    </div>
                    <h2 className="card-number">01</h2>
                  </div>
                  <p className="card-desc">
                    AI and ML technologies empower businesses to harness data for
                    predictive insights, automation, and intelligent
                    decision-making, optimizing processes and driving innovation
                    across industries.
                  </p>
                </div>
              </div>
              <div
                className="about-third__card right"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
              >
                <div className="card-content">
                  <div className="card-header">
                    <div className="card-icon-heading">
                      <img src={DevOpsIcon} alt="DevOps Icon" className="card-icon" />
                      <h3 className="card-subheading">DevOps</h3>
                    </div>
                    <h2 className="card-number">02</h2>
                  </div>
                  <p className="card-desc">
                    DevOps integrates development and IT operations to accelerate
                    software delivery through CI/CD pipelines, infrastructure
                    automation, and continuous monitoring, improving efficiency
                    and collaboration.
                  </p>
                </div>
              </div>
              <div
                className="about-third__card left"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
              >
                <div className="card-content">
                  <div className="card-header">
                    <div className="card-icon-heading">
                      <img src={SalesforceIcon} alt="Salesforce Icon" className="card-icon" />
                      <h3 className="card-subheading">Salesforce</h3>
                    </div>
                    <h2 className="card-number">03</h2>
                  </div>
                  <p className="card-desc">
                    Salesforce is a CRM platform that integrates sales, service,
                    and marketing tools, enabling businesses to optimize customer
                    engagement, automate processes, and drive growth through
                    actionable insights.
                  </p>
                </div>
              </div>
              <div
                className="about-third__card right"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
              >
                <div className="card-content">
                  <div className="card-header">
                    <div className="card-icon-heading">
                      <img src={ServiceNowIcon} alt="ServiceNow Icon" className="card-icon" />
                      <h3 className="card-subheading">ServiceNow</h3>
                    </div>
                    <h2 className="card-number">04</h2>
                  </div>
                  <p className="card-desc">
                    ServiceNow streamlines IT service management (ITSM) and
                    operations (ITOM) with automation, offering solutions for
                    incident management, workflow optimization, and custom
                    application development to enhance enterprise efficiency.
                  </p>
                </div>
              </div>
              <div
                className="about-third__card left"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
              >
                <div className="card-content">
                  <div className="card-header">
                    <div className="card-icon-heading">
                      <img src={MERNIcon} alt="MERN Stack Icon" className="card-icon" />
                      <h3 className="card-subheading">MERN Stack</h3>
                    </div>
                    <h2 className="card-number">05</h2>
                  </div>
                  <p className="card-desc">
                    Comprehensive MERN stack development leveraging MongoDB,
                    Express, React, and Node.js to build dynamic, full-stack
                    applications. These solutions are designed for scalability and
                    real-time performance, offering flexibility and high
                    efficiency. Every project is executed with modern web
                    standards in mind for robust and long-term viability.
                  </p>
                </div>
              </div>
              <div
                className="about-third__card right"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
              >
                <div className="card-content">
                  <div className="card-header">
                    <div className="card-icon-heading">
                      <img src={UIUXIcon} alt="UI/UX Icon" className="card-icon" />
                      <h3 className="card-subheading">UI / UX</h3>
                    </div>
                    <h2 className="card-number">06</h2>
                  </div>
                  <p className="card-desc">
                    Our UI/UX services create intuitive, user-centric designs that
                    enhance usability and engagement. We combine aesthetics with
                    functionality to deliver seamless, responsive experiences
                    aligned with your business goals.
                  </p>
                </div>
              </div>
              <div
                className="about-third__card left"
                style={{ marginTop: "6rem", marginBottom: "2rem" }}
              >
                <div className="card-content">
                  <div className="card-header">
                    <div className="card-icon-heading">
                      <img src={DotNetIcon} alt=".NET Icon" className="card-icon" />
                      <h3 className="card-subheading">.NET Development</h3>
                    </div>
                    <h2 className="card-number">07</h2>
                  </div>
                  <p className="card-desc">
                    .NET-based application development tailored to meet
                    enterprise-level requirements with secure, high-performance
                    solutions. The power of the .NET framework is utilized to
                    deliver scalable, efficient applications that support complex
                    business operations. These applications are designed for both
                    reliability and flexibility to adapt to evolving business
                    needs.
                  </p>
                </div>
              </div>
              <div
                className="about-third__card right"
                style={{ marginTop: "6rem", marginBottom: "8rem" }}
              >
                <div className="card-content">
                  <div className="card-header">
                    <div className="card-icon-heading">
                      <img src={ECommerceIcon} alt="E-Commerce Icon" className="card-icon" />
                      <h3 className="card-subheading">E-Commerce</h3>
                    </div>
                    <h2 className="card-number">08</h2>
                  </div>
                  <p className="card-desc">
                    Design solutions focused on creating user interfaces and
                    experiences that are intuitive, responsive, and visually
                    appealing. The process prioritizes usability, engagement, and
                    functionality, ensuring that digital products not only meet
                    user expectations but also drive conversion and enhance brand
                    consistency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;