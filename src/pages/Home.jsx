import React, { useCallback } from "react";
import { Link } from "react-router-dom";
import { useSpring, animated as Animated } from "react-spring";
import { FiMail } from "react-icons/fi";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import "../styles/Home.css";

function Home() {
  const fadeIn = useSpring({
    from: { opacity: 0, transform: "translateY(20px)" },
    to: { opacity: 1, transform: "translateY(0)" },
    delay: 300,
  });

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <div className="home-wrapper position-relative">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              resize: true,
            },
            modes: {
              repulse: { distance: 100, duration: 0.4 },
            },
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
              direction: "none",
              random: false,
              straight: false,
              outModes: { default: "bounce" },
            },
            number: {
              value: 50,
              density: { enable: true, area: 800 },
            },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 5 } },
          },
          detectRetina: true,
        }}
        className="particles-bg"
      />

      <Animated.div
        style={fadeIn}
        className="container-fluid home-container mt-5"
      >
        <div className="row align-items-center">
          <div className="col-12 col-md-8 home-left order-2 order-lg-1">
            <h1 className="home-heading">
              <span className="heading-part1">Transforming Ideas</span>
              <span className="heading-part2"> into Powerful Websites</span>
            </h1>

            <p className="home-description">
              Revolutionize your workflows with our expertise in ServiceNow,
              Salesforce, Power BI, JavaScript, and React. Discover new
              opportunities, optimize efficiency, and fuel growth with
              customized solutions tailored to your business needs.
            </p>

            <div className="home-buttons">
              <Link to="/contact" className="btn-primary">
                <FiMail style={{ marginRight: "8px", marginTop: "-2.5px" }} />
                Contact Us
              </Link>
            </div>
          </div>
          <div className="col-12 col-md-4 home-right order-1 order-md-2">
            <DotLottieReact
              src="https://lottie.host/cb5a572c-d479-4639-af72-c06fd4241191/QX01o2DOau.lottie"
              loop
              autoplay
            />
          </div>
        </div>
      </Animated.div>
    </div>
  );
}

export default Home;
