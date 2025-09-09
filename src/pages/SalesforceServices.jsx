// src/pages/SalesforceServices.jsx
import React, { useEffect, useRef } from "react";
import "../styles/AIServices.css";

// Reuse existing assets or swap to Salesforce-specific ones if you have them
import ServicesHero from "../assets/services/serviceshero.png";
import SalesforceImage from "../assets/services/SalesForceImage.png"; // placeholder; replace when you add a Salesforce visual
import ContentImage from "../assets/services/ContentImage.png";

export default function SalesforceServices() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const lastTargetRef = useRef(null);

  // ---- Content (Salesforce flavored) ----
  const items = [
    {
      title: "Streamlined Sales Processes",
      body: "We implement Salesforce to automate lead management, track opportunities, and optimize sales pipelines — enabling faster, more efficient conversions.",
    },
    {
      title: "Enhanced Customer Service",
      body: "By leveraging Salesforce Service Cloud, businesses can deliver personalized, responsive support, improving satisfaction and loyalty.",
    },
    {
      title: "Marketing Automation",
      body: "Salesforce Marketing Cloud integration helps industries run targeted campaigns, analyze engagement, and optimize ROI.",
    },
    {
      title: "Data-Driven Insights",
      body: "We connect companies to Salesforce analytics tools, transforming raw data into actionable insights for smarter decision-making.",
    },
    {
      title: "Seamless Integrations",
      body: "We bridge Salesforce with other business systems to ensure smooth data flow and cohesive operations across the organization.",
    },
    {
      title: "Scalable Solutions",
      body: "Our Salesforce implementations are designed to grow with your business, adapting to changing needs and supporting long-term expansion.",
    },
  ];

  // Sticky should stop when the last item with this title finishes
  const targetTitle = "Salesforce in Enterprise Transformation";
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
            <div className="col-12 col-md-8">
              <p className="ais-hero-eyebrow text-uppercase fw-bolder">
                SALES FORCE
              </p>
              <p className="ais-hero-title">
                Simplifying complexity <br /> with Salesforce innovation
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
                Sales force
              </h1>
              <hr />
              <h2 className="ais-band-title">
                How Silmun Powers Salesforce Transformation
              </h2>
              <p className="ais-band-body">
                <span className="fw-bolder">Salesforce</span> is at the center
                of smarter customer relationship management. We help businesses
                implement Salesforce solutions to streamline sales, service, and
                marketing operations. From automation of workflows to real-time
                analytics, our Salesforce services enable companies to enhance
                customer engagement, improve team efficiency, and drive growth.
                By combining strategy with technology, we ensure Salesforce
                becomes a practical tool that transforms business operations and
                delivers measurable results
              </p>
            </div>

            {/* RIGHT: image with hover-zoom */}
            <div className="col-12 col-lg-6 mb-5">
              <div className="ais-zoom-wrap">
                <img
                  src={SalesforceImage}
                  alt="Salesforce Customer 360"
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
                  Empowering Enterprises with Smarter Salesforce Workflows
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
