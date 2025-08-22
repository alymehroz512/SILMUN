import React, { useCallback } from "react";
import { useSpring, animated as Animated } from "@react-spring/web";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import "../styles/Testimonials.css";
import TestimonialsHeroImage from "../assets/testimonials/testimonialsHero.svg";
import TesCard2 from '../assets/testimonials/TesCard2.svg';
import SecondSectionImage from '../assets/testimonials/secondSection.svg';

function Testimonials() {
  // Animation for the hero section
  const firstSectionSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 50, friction: 12 },
    delay: 200,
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
          style={{ backgroundImage: `url(${TestimonialsHeroImage})` }}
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
                Testimonials
              </h1>
              <p
                className="hero__subtitle text-capitalize text-start mb-5"
                style={{ color: "#fff" }}
              >
                At Silmun, we take pride in the success stories we've helped build. Our commitment to excellence in talent acquisition and bespoke software development has earned the trust of industry leaders across diverse sectors. Discover how our clients' experiences reflect the quality, reliability, and impact of our work.
              </p>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="section testimonials-section">
        <div
          className="testimonials__background"
          style={{ backgroundImage: `url(${SecondSectionImage})` }}
        ></div>
        <div className="container mt-5 mb-5">
          <div className="row">
            {/* Card 1 */}
            <div className="col-md-6 mb-4">
              <div className="testimonial-card">
                <div className="card-top">
                  <div className="client-image">
                    <img
                      src={TesCard2}
                      alt="Client 1"
                      className="circular-img mt-5"
                    />
                  </div>
                  <div className="card-content">
                    <div className="stars">★★★★★</div>
                    <div className="description">
                      <p>
                        Silmun's talent acquisition services transformed our hiring process. Their team delivered exceptional candidates tailored to our needs, driving our success.
                      </p>
                    </div>
                    <h3 className="client-name">Jane Smith</h3>
                    <h4 className="client-position">CEO, Tech Innovations</h4>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 2 */}
            <div className="col-md-6 mb-4">
              <div className="testimonial-card">
                <div className="card-top">
                  <div className="client-image">
                    <img
                      src={TesCard2}
                      alt="Client 2"
                      className="circular-img mt-5"
                    />
                  </div>
                  <div className="card-content">
                    <div className="stars">★★★★★</div>
                    <div className="description">
                      <p>
                        Silmun's software solutions surpassed our expectations. Their reliable and efficient approach significantly boosted our business growth and performance.
                      </p>
                    </div>
                    <h3 className="client-name">Michael Johnson</h3>
                    <h4 className="client-position">CTO, Global Enterprises</h4>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 3 */}
            <div className="col-md-6 mb-4">
              <div className="testimonial-card">
                <div className="card-top">
                  <div className="client-image">
                    <img
                      src={TesCard2}
                      alt="Client 3"
                      className="circular-img mt-5"
                    />
                  </div>
                  <div className="card-content">
                    <div className="stars">★★★★★</div>
                    <div className="description">
                      <p>
                        Silmun's expertise streamlined our operations. Their robust software platform scaled seamlessly, supporting our company's rapid growth and goals.
                      </p>
                    </div>
                    <h3 className="client-name">Emily Davis</h3>
                    <h4 className="client-position">COO, NextGen Solutions</h4>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 4 */}
            <div className="col-md-6 mb-4">
              <div className="testimonial-card">
                <div className="card-top">
                  <div className="client-image">
                    <img
                      src={TesCard2}
                      alt="Client 4"
                      className="circular-img mt-5"
                    />
                  </div>
                  <div className="card-content">
                    <div className="stars">★★★★★</div>
                    <div className="description">
                      <p>
                        Silmun's personalized approach was a game-changer. Their talent acquisition ensured we hired the right professionals at the perfect time.
                      </p>
                    </div>
                    <h3 className="client-name">Robert Lee</h3>
                    <h4 className="client-position">HR Director, Innovate Corp</h4>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 5 */}
            <div className="col-md-6 mb-0">
              <div className="testimonial-card">
                <div className="card-top">
                  <div className="client-image">
                    <img
                      src={TesCard2}
                      alt="Client 5"
                      className="circular-img mt-5"
                    />
                  </div>
                  <div className="card-content">
                    <div className="stars">★★★★★</div>
                    <div className="description">
                      <p>
                        Silmun empowered our team with innovative tools. Their solutions enhanced productivity and significantly improved our client satisfaction rates.
                      </p>
                    </div>
                    <h3 className="client-name">Sarah Brown</h3>
                    <h4 className="client-position">CEO, FutureTech</h4>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 6 */}
            <div className="col-md-6 mb-0">
              <div className="testimonial-card">
                <div className="card-top">
                  <div className="client-image">
                    <img
                      src={TesCard2}
                      alt="Client 6"
                      className="circular-img mt-5"
                    />
                  </div>
                  <div className="card-content">
                    <div className="stars">★★★★★</div>
                    <div className="description">
                      <p>
                        Silmun delivered a seamless experience throughout. From consultation to implementation, their team achieved outstanding results for our business.
                      </p>
                    </div>
                    <h3 className="client-name">David Wilson</h3>
                    <h4 className="client-position">Founder, BrightPath</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Testimonials;