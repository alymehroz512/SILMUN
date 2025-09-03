import React from "react";
import {
  IoCodeSlashOutline,   // Pipelines / engineering work
  IoGitMergeOutline,    // CI/CD specialists
  IoPersonAddOutline,   // Right talent
  IoCubeOutline,        // Flexible staffing options
  IoRocketSharp,        // End-to-end support / scaling
} from "react-icons/io5";
import "../styles/DevopsServices.css";

import BackgroundImage from "../assets/services/servicesSecondSectionImage.svg";
import DevopsServicesImage1 from "../assets/services/DevopsServicesImage1.svg";
import CardsHeroImage from "../assets/services/CardsHeroImage.png";

function DevopsServices() {
  return (
    <>
      {/* HERO */}
      <section
        className="devops-hero"
        style={{ backgroundImage: `url(${CardsHeroImage})` }}
      >
        <div className="devops-hero-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="devops-hero-copy">
                <p className="devops-hero-eyebrow mt-5">DevOps</p>
                <h1 className="devops-hero-title mb-5">
                  Transforming operations through DevOps-driven innovation
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        className="devops-section"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="devops-background-overlay"></div>

        <div className="container position-relative">
          <div className="row justify-content-center mt-5 mb-5 align-items-stretch">
            {/* LEFT: text */}
            <div className="col-md-6 devops-content-left">
              <h3 className="devops-subheading mt-5">
                How Silmun Drives DevOps Success
              </h3>

              <ul className="bullet-list">
                <li className="bullet-item">
                  <div className="bullet-icon"><IoPersonAddOutline /></div>
                  <div className="bullet-content">
                    <h4>Right Talent, Real Impact</h4>
                    <p>
                      At Silmun, we support DevOps success by delivering the right
                      talent and flexible solutions to match your needs.
                    </p>
                  </div>
                </li>

                <li className="bullet-item">
                  <div className="bullet-icon"><IoGitMergeOutline /></div>
                  <div className="bullet-content">
                    <h4>Roles That Drive Efficiency</h4>
                    <p>
                      From DevOps engineers and cloud architects to CI/CD specialists
                      and automation experts, we connect you with professionals who
                      drive efficiency and innovation.
                    </p>
                  </div>
                </li>

                <li className="bullet-item">
                  <div className="bullet-icon"><IoCubeOutline /></div>
                  <div className="bullet-content">
                    <h4>Staffing Your Way</h4>
                    <p>
                      Our staffing services are tailored to your goals—whether you
                      require permanent hires, contract professionals, or a dedicated
                      project team.
                    </p>
                  </div>
                </li>

                <li className="bullet-item">
                  <div className="bullet-icon"><IoRocketSharp /></div>
                  <div className="bullet-content">
                    <h4>Beyond Placement</h4>
                    <p>
                      Beyond placement, we provide end-to-end support, supplying
                      talent that strengthens every stage of your DevOps journey.
                    </p>
                  </div>
                </li>

                <li className="bullet-item">
                  <div className="bullet-icon"><IoCodeSlashOutline /></div>
                  <div className="bullet-content">
                    <h4>From Pipelines to Scale</h4>
                    <p>
                      We help build pipelines, manage cloud infrastructure, and scale
                      operations for long-term success.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* RIGHT: image (matches content height + hover zoom) */}
            <div className="col-md-6 devops-img-col">
              <div className="devops-image-wrap">
                <img
                  src={DevopsServicesImage1}
                  alt="DevOps Services"
                  className="devops-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default DevopsServices;
