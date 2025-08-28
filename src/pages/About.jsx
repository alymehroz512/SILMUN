import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import "../styles/About.css";
// Local images
import AboutHeroImage from '../assets/about/abouthero.png';
import AboutFirstSectionNew from "../assets/about/aboutfirstsection.svg";
import SecondSectionImage1 from "../assets/about/secondsectionImage1.svg";
import SecondSectionImage2 from "../assets/about/secondsectionImage2.svg";
import FourthSectionImage from "../assets/about/sixsectionImage.svg";

function About() {
  // Framer Motion animation variants
  const zoomInOut = {
    hidden: { opacity: 0, scale: 0.8, filter: "blur(5px)" },
    visible: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
  };

  // Refs for in-view detection
  const heroRef = useRef(null);
  const firstSectionRef = useRef(null);
  const secondSectionRef = useRef(null);
  const fourthSectionRef = useRef(null);
  const fifthSectionRef = useRef(null);

  // Adjusted margin to ensure sections animate only when fully in view
  const heroInView = useInView(heroRef, { once: false, margin: "-20% 0px" });
  const firstSectionInView = useInView(firstSectionRef, { once: false, margin: "-20% 0px" });
  const secondSectionInView = useInView(secondSectionRef, { once: false, margin: "-20% 0px" });
  const fourthSectionInView = useInView(fourthSectionRef, { once: false, margin: "-20% 0px" });
  const fifthSectionInView = useInView(fifthSectionRef, { once: false, margin: "-20% 0px" });

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="section section--hero"
        style={{ backgroundImage: `url(${AboutHeroImage})` }}
        ref={heroRef}
      >
        <div className="container hero">
          <motion.div
            className="row justify-content-start hero__row mt-5 mb-5"
            variants={zoomInOut}
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
          >
            <motion.div
              className="col-12 col-md-12 hero__col hero__col--content text-start"
              variants={zoomInOut}
            >
              <motion.h1
                className="hero__title text-capitalize"
                style={{ color: '#07FBFF' }}
                variants={zoomInOut}
              >
                about us
              </motion.h1>
              <motion.p
                className="hero__subtitle w-75"
                style={{ color: '#FFFFFF' }}
                variants={zoomInOut}
              >
                Being a software service provider, Silmun is a trusted recruitment agency specializing in Salesforce, ServiceNow, AI, and DevOps talent acquisition. With a focus on precision and excellence, we help businesses scale by providing the right professionals to meet their technological and operational needs.
              </motion.p>
              {/* <motion.div className="hero__actions" variants={zoomInOut}>
                <Link to="#" className="btn btn--outline">
                  Read More
                </Link>
              </motion.div> */}
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* SECOND SECTION */}
      <section
        className="section section--about-first"
        ref={firstSectionRef}
      >
        <div className="container">
          <div className="row align-items-center gx-4 mt-5">
            <motion.div
              className="col-md-6 about-first__col--content order-md-1 order-1"
              variants={zoomInOut}
              initial="hidden"
              animate={firstSectionInView ? "visible" : "hidden"}
            >
              <motion.h3
                className="about-first__subheading"
                variants={zoomInOut}
              >
                About Us
              </motion.h3>
              <motion.h1
                className="about-first__title"
                variants={zoomInOut}
              >
                Connecting businesses with exceptional talent to drive success.
              </motion.h1>
              <div className="about-first__image-container d-md-none">
                <motion.img
                  src={AboutFirstSectionNew}
                  alt="About First Section"
                  className="about-first__image"
                  variants={zoomInOut}
                />
              </div>
              <motion.div
                className="about-first__content"
                variants={zoomInOut}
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
                      variants={zoomInOut}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
            <motion.div
              className="col-md-6 about-first__col--image order-md-2 order-2 d-none d-md-block"
              variants={zoomInOut}
              initial="hidden"
              animate={firstSectionInView ? "visible" : "hidden"}
            >
              <motion.img
                src={AboutFirstSectionNew}
                alt="About First Section"
                className="about-first__image"
                variants={zoomInOut}
              />
            </motion.div>
          </div>
        </div>
      </section>
      {/* THIRD SECTION */}
      <section
        className="section section--about-second"
        ref={secondSectionRef}
      >
        <div className="container">
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-second__col--content order-md-1 order-1"
              variants={zoomInOut}
              initial="hidden"
              animate={secondSectionInView ? "visible" : "hidden"}
            >
              <motion.h2
                className="about-second__title"
                variants={zoomInOut}
              >
                Mission
              </motion.h2>
              <motion.p
                className="about-second__description"
                variants={zoomInOut}
              >
                Silmun is focused on providing exceptional recruitment solutions
                that drive business success. We specialize in sourcing top-tier
                talent in Salesforce, ServiceNow, AI, and DevOps, empowering
                organizations with the expertise needed to driving innovation,
                efficiency, and sustained growth.
              </motion.p>
            </motion.div>
            <motion.div
              className="col-md-6 about-second__col--image order-md-2 order-2"
              variants={zoomInOut}
              initial="hidden"
              animate={secondSectionInView ? "visible" : "hidden"}
            >
              <motion.img
                src={SecondSectionImage1}
                alt="Second Section Image 1"
                className="about-second__image"
                variants={zoomInOut}
              />
            </motion.div>
          </div>
          <div className="row align-items-center gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-second__col--image order-md-1 order-2"
              variants={zoomInOut}
              initial="hidden"
              animate={secondSectionInView ? "visible" : "hidden"}
            >
              <motion.img
                src={SecondSectionImage2}
                alt="Second Section Image 2"
                className="about-second__image"
                variants={zoomInOut}
              />
            </motion.div>
            <motion.div
              className="col-md-6 about-second__col--content order-md-2 order-1"
              variants={zoomInOut}
              initial="hidden"
              animate={secondSectionInView ? "visible" : "hidden"}
            >
              <motion.h2
                className="about-second__title"
                variants={zoomInOut}
              >
                Vision
              </motion.h2>
              <motion.p
                className="about-second__description"
                variants={zoomInOut}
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
        </div>
      </section>
      {/* FOURTH SECTION */}
      <section
        className="section section--about-fourth"
        ref={fourthSectionRef}
      >
        <div className="container">
          <div className="row align-items-end gx-5 mt-5 mb-5">
            <motion.div
              className="col-md-6 about-fourth__col--image order-md-1 order-2"
              variants={zoomInOut}
              initial="hidden"
              animate={fourthSectionInView ? "visible" : "hidden"}
            >
              <motion.img
                src={FourthSectionImage}
                alt="Fourth Section Image"
                className="about-fourth__image"
                variants={zoomInOut}
              />
              <motion.div
                className="about-fourth__overlap-row"
                variants={zoomInOut}
              >
                <motion.p
                  className="about-fourth__overlap-description"
                  variants={zoomInOut}
                >
                  Enabling businesses with elite talent to drive innovation,
                  optimize operations, and secure long-term growth and success.
                </motion.p>
              </motion.div>
            </motion.div>
            <motion.div
              className="col-md-6 about-fourth__col--content order-md-2 order-1"
              variants={zoomInOut}
              initial="hidden"
              animate={fourthSectionInView ? "visible" : "hidden"}
            >
              <motion.div
                className="about-fourth__content"
                variants={zoomInOut}
              >
                <motion.h3
                  className="about-fourth__subheading"
                  variants={zoomInOut}
                >
                  Our Exceptional Strengths
                </motion.h3>
                <motion.h1
                  className="about-fourth__title"
                  variants={zoomInOut}
                >
                  Precision in Talent, Excellence in Innovation.
                </motion.h1>
                <motion.p
                  className="about-fourth__description"
                  variants={zoomInOut}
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
        </div>
      </section>
      {/* FIFTH SECTION */}
      <section
        className="section section--about-fifth"
        style={{ backgroundColor: '#F2F2F2' }}
        ref={fifthSectionRef}
      >
        <div className="container text-center">
          <motion.div
            className="row mt-5 mb-5"
            variants={zoomInOut}
            initial="hidden"
            animate={fifthSectionInView ? "visible" : "hidden"}
          >
            <motion.h2
              className="about-fifth__title"
              style={{ color: '#222222' }}
              variants={zoomInOut}
            >
              OUR PRESENCE
            </motion.h2>
            <motion.p
              className="about-fifth__description mx-auto"
              style={{ color: '#6C6C6C', maxWidth: '800px' }}
              variants={zoomInOut}
            >
              With a strong global footprint across key markets, we pride ourselves on being a trusted partner in recruitment and IT software solutions. Our network spans multiple regions, allowing us to tap into a diverse pool of talented professionals with rich experiences and cutting-edge technical skills. Whether it’s sourcing top-tier talent or delivering scalable software solutions, our team brings industry expertise, innovation, and a commitment to excellence. This global reach, combined with our deep understanding of local markets, enables us to meet the evolving needs of businesses worldwide.
            </motion.p>
            <div className="row justify-content-center mt-4">
              {["Pakistan", "Saudi Arabia", "UAE", "USA", "India"].map((country, index) => (
                <motion.div
                  key={index}
                  className="col-md-2 col-6 mb-4 d-flex justify-content-center"
                  variants={zoomInOut}
                >
                  <div className="about-fifth__card">
                    <p className="about-fifth__card-text">{country}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default About;