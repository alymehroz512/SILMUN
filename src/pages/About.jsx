import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSpring, animated as Animated } from "react-spring";
import "../styles/About.css";

// Local images
import AboutHero from "../assets/about/abouthero.svg";
import AboutFirstSection from "../assets/about/aboutfirstsection.svg";
import AboutFirstSectionPartners from "../assets/about/aboutfirstsectionpartners.svg";
import secondsectionImage1 from "../assets/about/secondsectionImage1.svg";
import secondsectionImage2 from "../assets/about/secondsectionImage2.svg";
import thirdsectionImage from "../assets/about/thirdsectionImage.svg";
import thirdsectioncardImage1 from "../assets/about/thirdsectioncardImage1.svg";
import thirdsectioncardImage2 from "../assets/about/thirdsectioncardImage2.svg";
import thirdsectioncardImage3 from "../assets/about/thirdsectioncardImage3.svg";
import fourthsectionbackgroundImage from "../assets/about/fourthsectionbackgroundImage.svg";
import fifthsectioncardImage1 from "../assets/about/fifthsectioncardImage1.svg";
import fifthsectioncardImage2 from "../assets/about/fifthsectioncardImage2.svg";
import fifthsectioncardImage3 from "../assets/about/fifthsectioncardImage1.svg";
import fifthsectioncardImage4 from "../assets/about/fifthsectioncardImage2.svg";
import fifthsectioncardImage5 from "../assets/about/fifthsectioncardImage1.svg";
import fifthsectioncardImage6 from "../assets/about/fifthsectioncardImage2.svg";
import fifthsectioncardImage7 from "../assets/about/fifthsectioncardImage1.svg";
import fifthsectioncardImage8 from "../assets/about/fifthsectioncardImage2.svg";
import fifthsectioncardImage9 from "../assets/about/fifthsectioncardImage1.svg";
import fifthsectioncardImage10 from "../assets/about/fifthsectioncardImage2.svg";
import fifthsectioncardImage11 from "../assets/about/fifthsectioncardImage1.svg";
import fifthsectioncardImage12 from "../assets/about/fifthsectioncardImage2.svg";
import fifthsectioncardImage13 from "../assets/about/fifthsectioncardImage1.svg";
import fifthsectioncardImage14 from "../assets/about/fifthsectioncardImage2.svg";
import sixsectionImage from "../assets/about/sixsectionImage.svg";

function About() {
  // Hero column animations
  const heroSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 200,
  });

  // Animation for the first section
  const firstSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 400,
  });

  // Animation for the second section
  const secondSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 600,
  });

  // Animation for the third section
  const thirdSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 800,
  });

  // Animation for the third section cards
  const thirdSectionCardsSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 1000,
  });

  // Animation for the fourth section
  const fourthSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 1200,
  });

  // Animation for the fifth section
  const fifthSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 1400,
  });

  // Animation for the sixth section
  const sixthSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 1600,
  });

  // Counter animation for 250+
  const counterSpring = useSpring({
    from: { number: 0 },
    to: { number: 250 },
    config: { duration: 2000 },
    delay: 600,
  });

  const [showMore, setShowMore] = useState(false);

  const projects = [
    {
      image: fifthsectioncardImage1,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage2,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage3,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage4,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage5,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage6,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage7,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage8,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage9,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage10,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage11,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage12,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage13,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
    {
      image: fifthsectioncardImage14,
      title: "Lorem Ipsum",
      desc: "Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum urna. Viverra enim purus viverra habitant.",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="section section--hero">
        <div
          className="hero__background"
          style={{ backgroundImage: `url(${AboutHero})` }}
        ></div>
        <div className="container hero">
          <div className="row justify-content-start hero__row mt-5 mb-5">
            <Animated.div
              style={heroSpring}
              className="col-md-8 hero__col hero__col--content text-start"
            >
              <h1
                className="hero__title text-uppercase mt-5"
                style={{ color: "#07FBFF" }}
              >
                About Us
              </h1>
              <p className="hero__subtitle" style={{ color: "#FFFFFF" }}>
                Silmun is a trusted recruitment agency specializing in
                Salesforce, ServiceNow, AI, and DevOps talent acquisition. With
                a focus on precision and excellence, we help businesses scale by
                providing the right professionals to meet their technological
                and operational needs.
              </p>
              <div className="hero__actions">
                <Link to="/about" className="btn btn--outline">
                  Read More
                </Link>
              </div>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* FIRST SECTION */}
      <section className="section section--about-first">
        <div className="container">
          <div className="row align-items-center gx-4 mt-5">
            <Animated.div
              style={firstSectionSpring}
              className="col-md-6 about-first__col--content order-md-1 order-1"
            >
              <h3 className="about-first__subheading">About Us</h3>
              <h2 className="about-first__title">
                Build trust and competitive edge.
              </h2>
              <div className="about-first__image-container d-md-none">
                <img
                  src={AboutFirstSection}
                  alt="About First Section"
                  className="about-first__image"
                />
              </div>
              <div className="about-first__content">
                <ul className="about-first__list">
                  <li className="about-first__list-item">
                    24/7 Global Support
                  </li>
                  <li className="about-first__list-item">
                    98% Placement Success Rate
                  </li>
                  <li className="about-first__list-item">
                    Access to 20,000+ Pre-Vetted IT Professionals
                  </li>
                  <li className="about-first__list-item">
                    Speed of Hiring (e.g., Talent in 48 Hours)
                  </li>
                  <li className="about-first__list-item">
                    Our Presence on Platforms: Upwork, Clutch, LinkedIn
                  </li>
                </ul>
              </div>
            </Animated.div>
            <div className="col-md-6 about-first__col--image order-md-2 order-2 d-none d-md-block">
              <img
                src={AboutFirstSection}
                alt="About First Section"
                className="about-first__image"
              />
            </div>
          </div>
          <div className="row mb-4">
            <div className="col-12 text-center mt-2">
              <h2 className="trusted-heading">
                Trusted By{" "}
                <Animated.span>
                  {counterSpring.number.to((n) => Math.floor(n))}
                </Animated.span>
                + Companies
              </h2>
              <img
                src={AboutFirstSectionPartners}
                alt="Trusted Partners"
                className="about-first__partners-image mt-3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION */}
      <section className="section section--about-second">
        <div className="container">
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <Animated.div
              style={secondSectionSpring}
              className="col-md-6 about-second__col--content order-md-1 order-1"
            >
              <h2 className="about-second__title">Mission</h2>
              <p className="about-second__description">
                Silmun is focused on providing exceptional recruitment solutions
                that drive business success. We specialize in sourcing top-tier
                talent in Salesforce, ServiceNow, AI, and DevOps, empowering
                organizations with the expertise needed to driving innovation,
                efficiency, and sustained growth.
              </p>
            </Animated.div>
            <div className="col-md-6 about-second__col--image order-md-2 order-2">
              <img
                src={secondsectionImage1}
                alt="Second Section Image 1"
                className="about-second__image"
              />
            </div>
          </div>
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <div className="col-md-6 about-second__col--image order-md-1 order-2">
              <img
                src={secondsectionImage2}
                alt="Second Section Image 2"
                className="about-second__image"
              />
            </div>
            <Animated.div
              style={secondSectionSpring}
              className="col-md-6 about-second__col--content order-md-2 order-1"
            >
              <h2 className="about-second__title">Vision</h2>
              <p className="about-second__description">
                At Silmun, our vision is to be the leading recruitment agency
                that shapes the future of business by connecting organizations
                with exceptional talent across emerging technology sectors. We
                aim to build a dynamic network of highly skilled professionals
                in Salesforce, ServiceNow, AI, and DevOps, empowering businesses
                to drive innovation and achieve operational excellence.
              </p>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* THIRD SECTION */}
      <section className="section section--about-third">
        <div className="container">
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <div className="col-md-6 about-third__col--image order-md-1 order-2">
              <img
                src={thirdsectionImage}
                alt="Third Section Image"
                className="about-third__image"
              />
            </div>
            <Animated.div
              style={thirdSectionSpring}
              className="col-md-6 about-third__col--content order-md-2 order-1"
            >
              <h3 className="about-third__subheading">Loreum Ipsum</h3>
              <h1 className="about-third__title">
                Loreum Ipsum Dummy Text Data
              </h1>
              <p className="about-third__description">
                Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum
                urna. Viverra enim purus viverra habitant. Aenean tempor nunc
                phasellus dictum. Viverra enim purus viverra habitant. Aenean
                tempor nunc phasellus dictum.
              </p>
            </Animated.div>
          </div>
          <div className="row gx-4 gy-4 mt-5 mb-5">
            <Animated.div
              style={thirdSectionCardsSpring}
              className="col-md-4 about-third__card"
            >
              <img
                src={thirdsectioncardImage1}
                alt="Card Image 1"
                className="about-third__card-image"
              />
              <h3 className="about-third__card-title">Lorem Ipsum</h3>
              <p className="about-third__card-description">
                Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum
                urna. Viverra enim purus viverra habitant.
              </p>
              <Link to="/about" className="btn btn--card">
                Read More
              </Link>
            </Animated.div>
            <Animated.div
              style={thirdSectionCardsSpring}
              className="col-md-4 about-third__card"
            >
              <img
                src={thirdsectioncardImage2}
                alt="Card Image 2"
                className="about-third__card-image"
              />
              <h3 className="about-third__card-title">Lorem Ipsum</h3>
              <p className="about-third__card-description">
                Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum
                urna. Viverra enim purus viverra habitant.
              </p>
              <Link to="/about" className="btn btn--card">
                Read More
              </Link>
            </Animated.div>
            <Animated.div
              style={thirdSectionCardsSpring}
              className="col-md-4 about-third__card"
            >
              <img
                src={thirdsectioncardImage3}
                alt="Card Image 3"
                className="about-third__card-image"
              />
              <h3 className="about-third__card-title">Lorem Ipsum</h3>
              <p className="about-third__card-description">
                Lorem ipsum dolor sit amet consectetur. Eu nunc phasellus dictum
                urna. Viverra enim purus viverra habitant.
              </p>
              <Link to="/about" className="btn btn--card">
                Read More
              </Link>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* FOURTH SECTION */}
      <section className="section section--about-fourth">
        <div
          className="fourth__background"
          style={{ backgroundImage: `url(${fourthsectionbackgroundImage})` }}
        ></div>
        <div className="container">
          <Animated.div
            style={fourthSectionSpring}
            className="row justify-content-center mt-5 mb-5"
          >
            <div className="col-12 text-center">
              <h2 className="about-fourth__title">Our Services and Works</h2>
              <p className="about-fourth__description">
                Silmun offers specialized recruitment solutions across
                Salesforce, ServiceNow, AI, DevOps, and software development,
                connecting businesses with top-tier professionals to drive
                innovation, optimize processes, and ensure scalable growth.
              </p>
            </div>
          </Animated.div>
          <div className="row justify-content-center mt-5 mb-5">
            <div className="col-12 position-relative">
              <div className="vertical-line"></div>
              <div className="about-fourth__card right" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                <h2 className="card-number">01</h2>
                <h3 className="card-subheading mx-lg-3">ServiceNow</h3>
                <p className="card-desc">
                  ServiceNow streamlines IT service management (ITSM) and
                  operations (ITOM) with automation, offering solutions for
                  incident management, workflow optimization, and custom
                  application development to enhance enterprise efficiency.
                </p>
              </div>
              <div className="about-fourth__card left" style={{ marginTop: '6rem', marginBottom: '2rem' }}>
                <h2 className="card-number">02</h2>
                <h3 className="card-subheading mx-lg-3">Salesforce</h3>
                <p className="card-desc">
                  Salesforce is a CRM platform that integrates sales, service,
                  and marketing tools, enabling businesses to optimize customer
                  engagement, automate processes, and drive growth through
                  actionable insights.
                </p>
              </div>
              <div className="about-fourth__card right" style={{ marginTop: '6rem', marginBottom: '2rem' }}>
                <h2 className="card-number">03</h2>
                <h3 className="card-subheading mx-lg-3">AI and Machine Learning</h3>
                <p className="card-desc">
                  AI and ML technologies empower businesses to harness data for
                  predictive insights, automation, and intelligent
                  decision-making, optimizing processes and driving innovation
                  across industries.
                </p>
              </div>
              <div className="about-fourth__card left" style={{ marginTop: '6rem', marginBottom: '8rem' }}>
                <h2 className="card-number">04</h2>
                <h3 className="card-subheading mx-lg-3">DevOps</h3>
                <p className="card-desc">
                  DevOps integrates development and IT operations to accelerate
                  software delivery through CI/CD pipelines, infrastructure
                  automation, and continuous monitoring, improving efficiency
                  and collaboration.
                </p>
              </div>
              <div className="about-fourth__card center">
                <h2 className="card-number">05</h2>
                <h3 className="card-subheading mx-lg-3">Software Development</h3>
                <p className="card-desc">
                  Software development involves creating tailored web and mobile
                  applications, APIs, and system integrations, focusing on
                  scalable, secure solutions that address business challenges
                  and enhance operational performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIFTH SECTION */}
      <section className="section section--about-fifth">
        <div className="container">
          <Animated.div
            style={fifthSectionSpring}
            className="row justify-content-center mb-2"
          >
            <div className="col-12 text-center">
              <h2 className="about-fifth__title">Projects</h2>
              <p className="about-fifth__description">
                Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem is simply free text quis bibendum. There are many variations of passages of available Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem is simply free text quis bibendum. There are many variations of passages of available
              </p>
            </div>
          </Animated.div>
          <div className="row gx-5 gy-5">
            {projects.slice(0, showMore ? 14 : 2).map((project, index) => (
              <Animated.div
                key={index}
                style={thirdSectionCardsSpring}
                className="col-md-6 about-fifth__card"
              >
                <img
                  src={project.image}
                  alt={`Card Image ${index + 1}`}
                  className="about-fifth__card-image"
                />
                <h3 className="about-fifth__card-title">{project.title}</h3>
                <p className="about-fifth__card-description">{project.desc}</p>
              </Animated.div>
            ))}
          </div>
          <div className="text-center mt-4 mb-5">
            <button
              onClick={() => setShowMore(!showMore)}
              className="btn btn--show-more"
            >
              {showMore ? "Show Less" : "Show More"}
            </button>
          </div>
        </div>
      </section>

      {/* SIXTH SECTION */}
      <section className="section section--about-sixth">
        <div className="container">
          <div className="row align-items-end gx-5 mt-5 mb-5">
            <Animated.div
              style={sixthSectionSpring}
              className="col-md-6 about-sixth__col--image order-md-1 order-2"
            >
              <img
                src={sixsectionImage}
                alt="Six Section Image"
                className="about-sixth__image"
              />
              <div className="about-sixth__overlap-row">
                <h3 className="about-sixth__overlap-subheading">Read Will Be Smart</h3>
                <p className="about-sixth__overlap-description">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                </p>
              </div>
            </Animated.div>
            <Animated.div
              style={sixthSectionSpring}
              className="col-md-6 about-sixth__col--content order-md-2 order-1"
            >
              <div className="about-sixth__content">
                <h3 className="about-sixth__subheading">Why Choose Us</h3>
                <h1 className="about-sixth__title">Precision in Talent, Excellence in Innovation.</h1>
                <p className="about-sixth__description">
                  Silmun provides tailored recruitment solutions, connecting businesses with top professionals in Salesforce, ServiceNow, AI, DevOps, and software development. Our strategic approach ensures access to the right talent, driving innovation and operational excellence to support long-term growth.
                </p>
              </div>
            </Animated.div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;