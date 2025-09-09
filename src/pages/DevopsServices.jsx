// src/pages/DevopsServices.jsx
import React, { useEffect, useRef } from "react";
import "../styles/AIServices.css";

// You can reuse the same images or point to DevOps-specific ones if you have them
import ServicesHero from "../assets/services/serviceshero.png"; // or: ../assets/devops/serviceshero.png
import DevOpsImage from "../assets/services/DevOpsImage.png"; // placeholder; replace with ../assets/devops/devops.png if available
import ContentImage from "../assets/services/ContentImage.png";

export default function DevopsServices() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const lastTargetRef = useRef(null);

  // ---- Content (DevOps flavored) ----
  const items = [
    {
      title: "DevOps in Software Delivery",
      body: "We help businesses adopt DevOps practices to accelerate software delivery. By automating deployments, streamlining release cycles, and reducing errors, we ensure faster time-to-market with greater reliability.",
    },
    {
      title: "DevOps in Infrastructure Management",
      body: "Our DevOps solutions enable industries to manage infrastructure more efficiently through automation and continuous monitoring. This reduces downtime, improves scalability, and ensures systems remain secure and responsive.",
    },
    {
      title: "DevOps in Collaboration",
      body: "We bridge development and operations teams with modern DevOps tools and culture. This fosters better communication, eliminates silos, and creates a shared responsibility for delivering high-quality solutions.",
    },
    {
      title: "DevOps in Business Agility",
      body: "By implementing DevOps, we help businesses become more agile and adaptive. Continuous integration and delivery empower industries to respond quickly to market changes, innovate faster, and maintain a competitive edge.",
    },
    {
      title: "DevOps in Enterprise Transformation",
      body: "From monolith-to-microservices journeys to Kubernetes rollouts, we enable predictable scaling, environment parity, and progressive delivery for complex portfolios.",
    },
    {
      title: "DevOps in Enterprise Transformation",
      body: "We align culture, tools, and processes accelerating value flow from idea to production with automated governance, standardized workflows, and continuous improvement.",
    },
  ];

  // Sticky should stop when the last "DevOps in Enterprise Transformation" paragraph ends
  const targetTitle = "DevOps in Enterprise Transformation";
  const lastTargetIndex = (() => {
    let idx = -1;
    items.forEach((it, i) => {
      if (it.title.trim().toLowerCase() === targetTitle.toLowerCase()) idx = i;
    });
    return idx === -1 ? items.length - 1 : idx;
  })();

  useEffect(() => {
    const section = sectionRef.current;
    const stickyEl = leftRef.current;
    if (!section || !stickyEl) return;

    const nav = document.querySelector(".navbar, header, .site-nav");
    const getNavH = () => (nav ? nav.offsetHeight : 80);

    const applyNavHVar = () => {
      section.style.setProperty("--nav-h", getNavH() + "px");
    };
    applyNavHVar();

    const onScroll = () => {
      const navH = getNavH();

      // Disable sticky on <992px
      if (window.matchMedia("(max-width: 991px)").matches) {
        stickyEl.classList.remove("is-fixed", "is-abs");
        stickyEl.style.width = "";
        stickyEl.style.left = "";
        stickyEl.style.top = "";
        return;
      }

      const rect = section.getBoundingClientRect();
      const secTop = window.scrollY + rect.top;
      const start = secTop - navH;

      // Fallback end = section bottom
      let end = window.scrollY + rect.bottom - navH;

      // Prefer stopping at the last target paragraph bottom
      if (lastTargetRef.current) {
        const lastPara = lastTargetRef.current.querySelector(".ais-item-body");
        const targetRect = (
          lastPara || lastTargetRef.current
        ).getBoundingClientRect();

        const stickyH = stickyEl.offsetHeight;
        const targetBottom = window.scrollY + targetRect.bottom;

        end = targetBottom - stickyH - navH;
      }

      if (window.scrollY < start) {
        // Before section
        stickyEl.classList.remove("is-fixed", "is-abs");
        stickyEl.style.width = "";
        stickyEl.style.left = "";
        stickyEl.style.top = "";
      } else if (window.scrollY >= start && window.scrollY < end) {
        // Fixed within the section
        const parentRect = stickyEl.parentElement.getBoundingClientRect();
        stickyEl.style.left = parentRect.left + "px";
        stickyEl.style.width = parentRect.width + "px";
        stickyEl.style.top = "";
        stickyEl.classList.add("is-fixed");
        stickyEl.classList.remove("is-abs");
      } else {
        // After end: freeze as absolute inside its column
        stickyEl.classList.remove("is-fixed");
        stickyEl.classList.add("is-abs");

        const asideRect = stickyEl.parentElement.getBoundingClientRect();
        const asideTopDoc = window.scrollY + asideRect.top;
        const startAbs = asideTopDoc - navH;
        const topAbs = Math.max(0, end - startAbs);

        stickyEl.style.top = topAbs + "px";
        stickyEl.style.width = "";
        stickyEl.style.left = "";
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      applyNavHVar();
      onScroll();
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [lastTargetIndex]);

  return (
    <div className="ais-page">
      {/* ===== HERO SECTION ===== */}
      <section
        className="ais-hero"
        style={{ backgroundImage: `url(${ServicesHero})` }}
      >
        <div className="container position-relative">
          <div className="row">
            <div className="col-12 col-md-8">
              <p className="ais-hero-eyebrow text-uppercase fw-bolder">
                DEVOPS
              </p>
              <p className="ais-hero-title">
                Transforming operations through DevOps-driven innovation
              </p>
            </div>
            <div className="d-none d-md-block col-md-6" />
          </div>
        </div>
      </section>

      {/* ===== ONE SECTION: BAND + STICKY (single background) ===== */}
      <section
        className="ais-band ais-section-bg mb-5"
        style={{ backgroundImage: `url(${ContentImage})` }}
      >
        <div className="container mt-5 mb-5">
          {/* Band top row */}
          <div className="row g-4 align-items-center mb-5">
            {/* LEFT: heading + paragraph */}
            <div className="col-12 col-lg-6 mb-5">
              <h1
                className="ais-band-title-eyebrow text-uppercase fw-bolder"
                style={{ fontSize: "70px" }}
              >
                DevOps
              </h1>
              <hr />
              <h2 className="ais-band-title">
                How Silmun Drives DevOps Success
              </h2>
              <p className="ais-band-body">
                <span className="fw-bolder">DevOps</span> is at the core of
                faster, more reliable software delivery. We implement DevOps
                practices to automate deployments, streamline release cycles,
                and enhance collaboration between development and operations
                teams. From continuous integration to infrastructure as code,
                our DevOps solutions help companies reduce errors, increase
                scalability, and accelerate time-to-market. By combining
                technology with strategy, we ensure DevOps becomes a practical
                tool that drives efficiency and business agility.
              </p>
            </div>

            {/* RIGHT: image with hover-zoom */}
            <div className="col-12 col-lg-6 mb-5">
              <div className="ais-zoom-wrap">
                <img
                  src={DevOpsImage}
                  alt="DevOps Delivery Automation"
                  className="ais-band-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Sticky content inside the same background section */}
          <div
            ref={sectionRef}
            className="ais-wrap row g-0 p-0 mb-0 align-items-start"
          >
            {/* LEFT column (sticky) */}
            <div className="col-12 col-lg-6 ais-left position-relative">
              <div ref={leftRef} className="ais-left-sticky">
                <p className="ais-heading mt-5">
                  Unlocking Speed, Agility, and Growth with DevOps
                </p>
              </div>
            </div>

            {/* RIGHT column (page-scrolling) */}
            <div className="col-12 col-lg-6 ais-right">
              {items.map((it, idx) => (
                <article
                  key={idx}
                  className="ais-item mt-5 mb-5 p-5"
                  ref={idx === lastTargetIndex ? lastTargetRef : null}
                >
                  <h3 className="ais-item-title">{it.title}</h3>
                  <p className="ais-item-body">{it.body}</p>
                </article>
              ))}
            </div>
          </div>
          {/* end sticky block */}
        </div>
      </section>
    </div>
  );
}
