// src/pages/UIUXServices.jsx
import React, { useEffect, useRef } from "react";
import "../styles/AIServices.css";

// Reuse existing visuals or swap to UI/UX-specific ones if you have them
import ServicesHero from "../assets/services/serviceshero.png";
import UIUXImage from "../assets/services/UIUXServicesImage.png"; // placeholder; replace with a UI/UX visual when available
import ContentImage from "../assets/services/ContentImage.png";

export default function UIUXServices() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const lastTargetRef = useRef(null);

  // ---- Content (UI/UX flavored) ----
  const items = [
    {
      title: "User Research & Discovery",
      body: "Interviews, surveys, and heuristic reviews to uncover needs, pain points, and Jobs-to-be-Done. We build personas and journey maps that guide every design decision.",
    },
    {
      title: "Information Architecture & Wireframes",
      body: "Clear navigation, site maps, and task flows. Low-fidelity wireframes validate structure early, minimizing rework and aligning stakeholders fast.",
    },
    {
      title: "Visual Design & Design Systems",
      body: "Component libraries, tokens, and patterns that scale across products. We craft brand-aligned UI with responsive rules and accessible color palettes.",
    },
    {
      title: "Prototyping & Usability Testing",
      body: "Interactive prototypes to test ideas quickly. We run moderated/unmoderated tests, synthesize insights, and iterate to raise task success and satisfaction.",
    },
    {
      title: "Accessibility & Inclusive Design",
      body: "WCAG-aware experiences with keyboard navigation, focus states, proper semantics, and contrast—so everyone can use your product confidently.",
    },
    {
      title: "Design in Product Transformation",
      body: "We align DesignOps, analytics, and experimentation to drive outcomes—shipping with quality at pace, from MVP to enterprise-scale platforms.",
    },
  ];

  // Sticky should stop when the last item with this title finishes
  const targetTitle = "Design in Product Transformation";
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

    // Detect fixed navbar height (fallback 80px)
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

      // Section metrics (for start threshold)
      const rect = section.getBoundingClientRect();
      const secTop = window.scrollY + rect.top;
      const start = secTop - navH;

      // Fallback end = section bottom
      let end = window.scrollY + rect.bottom - navH;

      // Prefer stopping when the last target paragraph bottom reaches sticky bottom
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
        const parentRect = stickyEl.parentElement.getBoundingClientRect(); // Bootstrap col
        stickyEl.style.left = parentRect.left + "px";
        stickyEl.style.width = parentRect.width + "px";
        stickyEl.style.top = ""; // use CSS top: var(--nav-h)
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

    const onResize = () => {
      applyNavHVar();
      onScroll();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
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
            <div className="col-12 col-md-6">
              <p className="ais-hero-eyebrow text-uppercase fw-bolder">
                UI/UX Design
              </p>
              <p className="ais-hero-title">
                Crafting Intuitive, Inclusive Experiences <br /> that Delight
                Users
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
                UI UX
              </h1>
              <hr />
              <h2 className="ais-band-title">
                How Silmun Shapes UI/UX Success
              </h2>
              <p className="ais-band-body">
                <span className="fw-bolder">Design</span> is key to creating
                meaningful, user-centric digital experiences. We help businesses
                implement design strategies that enhance usability, engagement,
                and brand perception. From intuitive interfaces to seamless user
                journeys, our UI/UX solutions ensure applications and platforms
                are both functional and visually compelling.
              </p>
            </div>

            {/* RIGHT: image with hover-zoom */}
            <div className="col-12 col-lg-6 mb-5">
              <div className="ais-zoom-wrap">
                <img
                  src={UIUXImage}
                  alt="UI/UX Design"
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
                  Redefining Digital Experiences with Powerful UI/UX Design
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
