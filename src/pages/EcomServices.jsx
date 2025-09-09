// src/pages/EcomServices.jsx
import React, { useEffect, useRef } from "react";
import "../styles/AIServices.css";

// Reuse existing visuals or swap to ecommerce-specific ones if you have them
import ServicesHero from "../assets/services/serviceshero.png";
import EcomImage from "../assets/services/EcomServicesImage.png"; // placeholder; replace with an ecommerce visual when available
import ContentImage from "../assets/services/ContentImage.png";

export default function EcomServices() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const lastTargetRef = useRef(null);

  // ---- Content (E-commerce flavored) ----
  const items = [
    {
      title: "Product Catalog & PDP",
      body: "Clean taxonomy, rich attributes, and SEO-friendly PDPs improve discovery and conversion. We add variants, bundles, and search that understands intent.",
    },
    {
      title: "Cart, Checkout & Payments",
      body: "One-page checkout, address validation, and saved wallets reduce friction. We integrate Stripe/PayPal, BNPL, and localized taxes for global scale.",
    },
    {
      title: "Order Management & Fulfillment",
      body: "OMS flows for split shipments, preorders, and returns. We connect warehouses, 3PLs, and last-mile carriers with real-time status and notifications.",
    },
    {
      title: "Personalization & CRM",
      body: "Behavioral segments, recommendations, and triggered journeys lift AOV and LTV. We sync customer 360 with email/SMS and loyalty programs.",
    },
    {
      title: "Analytics, Experimentation & SEO",
      body: "From funnel analytics to A/B tests and core web vitals, we tune UX and performance. Structured data and SSR help search engines index at speed.",
    },
    {
      title: "Ecommerce in Enterprise Transformation",
      body: "We align platform, content, and operations—creating golden paths for merchandisers and marketers to launch campaigns safely and quickly.",
    },
    {
      title: "Ecommerce in Enterprise Transformation",
      body: "Composable architectures (CMS, PIM, OMS) with API-first integrations decouple teams and accelerate delivery without vendor lock-in.",
    },
    {
      title: "Ecommerce in Enterprise Transformation",
      body: "Governed CI/CD, access controls, and observability keep releases predictable while scaling to seasonal peaks and global storefronts.",
    },
  ];

  // Sticky should stop when the last "Ecommerce in Enterprise Transformation" paragraph ends
  const targetTitle = "Ecommerce in Enterprise Transformation";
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
        const parentRect = stickyEl.parentElement.getBoundingClientRect();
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
              <p className="ais-hero-eyebrow fw-bolder text-uppercase">
                E-COMMERCE
              </p>
              <p className="ais-hero-title">
                Innovating the future of online retail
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
                E-Commerce
              </h1>
              <hr />
              <h2 className="ais-band-title">
                How Silmun Powers E-Commerce Success
              </h2>
              <p className="ais-band-body">
                <span className="fw-bolder">E-commerce</span> in this domain we
                help businesses implement robust e-commerce solutions that drive
                sales, streamline operations, and enhance customer experiences.
                From responsive storefronts to secure payment systems, our
                E-commerce services enable industries to build scalable and
                efficient digital platforms that meet modern business demands.
              </p>
            </div>

            {/* RIGHT: image with hover-zoom */}
            <div className="col-12 col-lg-6 mb-5">
              <div className="ais-zoom-wrap">
                <img
                  src={EcomImage}
                  alt="E-commerce storefront"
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
                  Turning Clicks into Growth with E-Commerce Success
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
