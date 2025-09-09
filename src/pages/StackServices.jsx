// src/pages/StackServices.jsx
import React, { useEffect, useRef } from "react";
import "../styles/AIServices.css";

// Reuse existing visuals or swap to stack-specific ones if you have them
import ServicesHero from "../assets/services/serviceshero.png";
import StackImage from "../assets/services/StackServicesImage.png"; // placeholder; replace when you add a Stack/MERN visual
import ContentImage from "../assets/services/ContentImage.png";

export default function StackServices() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const lastTargetRef = useRef(null);

  // ---- Content (MERN / full-stack flavored) ----
  const items = [
    {
      title: "Frontend Engineering (React/Next.js)",
      body: "We build responsive, accessible, and fast UIs with React and Next.js—SSR/SSG for SEO, code-splitting for performance, and design systems for consistency.",
    },
    {
      title: "Backend APIs (Node.js/Express)",
      body: "Production-grade REST/GraphQL APIs with layered architecture, validation, rate limiting, caching, and observability baked in from day one.",
    },
    {
      title: "Data Layer (MongoDB & Beyond)",
      body: "Schema design, indexing, and aggregation pipelines tuned for scale. We add Redis for hot paths and use S3/Blob storage for large assets.",
    },
    {
      title: "Auth, Security & Payments",
      body: "OAuth, JWT, and SSO with role-based access. OWASP hygiene, secrets management, audit logs—and Stripe/PayPal integrations that are safe and PCI-aware.",
    },
    {
      title: "Performance, Testing & DX",
      body: "Lighthouse/CLS budgets, image optimization, and CDN strategies. Unit/integration/E2E tests with CI to keep changes shippable and teams confident.",
    },
    {
      title: "Full-Stack in Enterprise Transformation",
      body: "We standardize scaffolds, golden paths, and env parity so feature teams move fast—shipping stable releases across web and mobile, at enterprise scale.",
    },
  ];

  // Sticky should stop when the last item with this title finishes
  const targetTitle = "Full-Stack in Enterprise Transformation";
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

      // Prefer ending when the last target paragraph bottom reaches sticky bottom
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
                MERN STACK
              </p>
              <p className="ais-hero-title">
                Scalable apps built with MERN expertise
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
                MERN Stack
              </h1>
              <hr />
              <h2 className="ais-band-title">
                How Silmun Powers MERN Stack Success
              </h2>
              <p className="ais-band-body">
                <span className="fw-bolder">MERN Stack</span> enables businesses
                to build fast, scalable, and modern web applications. We help
                industries implement MongoDB, Express.js, React, and Node.js to
                create seamless user experiences and robust back-end systems.
                From responsive front-end design to scalable server
                architecture, our MERN solutions empower businesses to innovate,
                enhance performance, and deliver value efficiently. By combining
                strategy with technology, we ensure MERN Stack becomes a
                practical tool that accelerates digital transformation.
              </p>
            </div>

            {/* RIGHT: image with hover-zoom */}
            <div className="col-12 col-lg-6 mb-5">
              <div className="ais-zoom-wrap">
                <img
                  src={StackImage}
                  alt="Modern Stack / MERN"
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
                  Fueling Modern <br /> Web Experiences with the MERN <br />{" "}
                  Stack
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
