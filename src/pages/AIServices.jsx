import React, { useEffect, useRef } from "react";
import "../styles/AIServices.css";

// Hero background
import ServicesHero from "../assets/services/serviceshero.png";
// Image for the new two-column band
import AIImage from "../assets/services/AI.png";
// Shared background for band + sticky (single image now)
import ContentImage from "../assets/services/ContentImage.png";

export default function AIServices() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);

  // We'll tag the last "AI in Industry Innovation" item with this ref
  const lastTargetRef = useRef(null);

  const items = [
    {
      title: "AI in Business Operations",
      body: "We help industries integrate AI into day-to-day operations, from automating repetitive processes to optimizing resource allocation. By implementing AI-driven workflows, businesses achieve higher accuracy, reduce costs, and free up teams to focus on strategic goals.",
    },
    {
      title: "AI in Data Analytics",
      body: "Our solutions connect businesses to the power of AI-driven analytics. We implement tools that process large datasets, uncover trends, and predict outcomes — enabling companies to make data-backed decisions with speed and confidence.",
    },
    {
      title: "AI in Customer Engagement",
      body: "We deploy AI solutions that personalize experiences and improve service quality. From intelligent chatbots to predictive support systems, we help businesses enhance customer satisfaction and build lasting loyalty through smarter interactions.",
    },
    {
      title: "AI in Industry Innovation",
      body: "We partner with industries to apply AI in reshaping traditional models. Whether in healthcare, retail, finance, or manufacturing, our AI implementations foster innovation, unlock new opportunities, and ensure businesses stay ahead in competitive markets.",
    },
    {
      title: "AI in Industry Innovation",
      body: "We partner with industries to apply AI in reshaping traditional models. Whether in healthcare, retail, finance, or manufacturing, our AI implementations foster innovation, unlock new opportunities, and ensure businesses stay ahead in competitive markets.",
    },
    {
      title: "AI in Industry Innovation",
      body: "We partner with industries to apply AI in reshaping traditional models. Whether in healthcare, retail, finance, or manufacturing, our AI implementations foster innovation, unlock new opportunities, and ensure businesses stay ahead in competitive markets.",
    },
  ];

  // Find the last index whose title matches "AI in Industry Innovation"
  const targetTitle = "AI in Industry Innovation";
  const lastTargetIndex = (() => {
    let idx = -1;
    items.forEach((it, i) => {
      if (it.title.trim().toLowerCase() === targetTitle.toLowerCase()) idx = i;
    });
    return idx === -1 ? items.length - 1 : idx; // fallback to last item if not found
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

      // Default end = section bottom (fallback)
      let end = window.scrollY + rect.bottom - navH;

      // If we have a last-target article, compute end from its PARAGRAPH bottom
      if (lastTargetRef.current) {
        const lastPara = lastTargetRef.current.querySelector(".ais-item-body");
        const targetRect = (
          lastPara || lastTargetRef.current
        ).getBoundingClientRect();

        const stickyH = stickyEl.offsetHeight;
        const targetBottom = window.scrollY + targetRect.bottom;

        // Keep sticky fixed until the paragraph's BOTTOM reaches
        // the sticky's BOTTOM (just under the navbar)
        end = targetBottom - stickyH - navH;
      }

      if (window.scrollY < start) {
        // Before section
        stickyEl.classList.remove("is-fixed", "is-abs");
        stickyEl.style.width = "";
        stickyEl.style.left = "";
        stickyEl.style.top = "";
      } else if (window.scrollY >= start && window.scrollY < end) {
        // Inside: fixed
        const parentRect = stickyEl.parentElement.getBoundingClientRect(); // Bootstrap col
        stickyEl.style.left = parentRect.left + "px";
        stickyEl.style.width = parentRect.width + "px";
        stickyEl.style.top = ""; // fixed uses CSS top: var(--nav-h)
        stickyEl.classList.add("is-fixed");
        stickyEl.classList.remove("is-abs");
      } else {
        // After end: absolute (freeze exactly where it left off)
        stickyEl.classList.remove("is-fixed");
        stickyEl.classList.add("is-abs");

        // Absolute top relative to the LEFT Bootstrap col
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
            <div className="col-12 col-md-6">
              <p className="ais-hero-eyebrow text-uppercase fw-bolder">
                ARTIFICIAL INTELLIGENCE
              </p>
              <p className="ais-hero-title">
                Harnessing artificial intelligence to power <br />
                real-world innovation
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
                ai
              </h1>
              <hr />
              <h2 className="ais-band-title">
                How Silmun Powers Artificial Intelligence Innovation
              </h2>
              <p className="ais-band-body">
                <span className="fw-bolder">Artificial Intelligence</span> is at
                the heart of smarter business operations. We leverage AI to
                streamline workflows, automate repetitive tasks, and uncover
                insights that drive better decision-making. From predictive
                analytics to intelligent chatbots, our AI solutions help
                companies reduce costs, enhance customer experiences, and
                improve efficiency. By combining technology with strategy, we
                ensure AI becomes a practical tool that supports your growth.
              </p>
            </div>

            {/* RIGHT: image with hover-zoom */}
            <div className="col-12 col-lg-6 mb-5">
              <div className="ais-zoom-wrap">
                <img
                  src={AIImage}
                  alt="Artificial Intelligence"
                  className="ais-band-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Sticky content lives INSIDE the same section & background */}
          <>
            <div
              ref={sectionRef}
              className="ais-wrap row g-0 p-0 mb-0 align-items-start"
            >
              {/* LEFT column (equal width) */}
              <div className="col-12 col-lg-6 ais-left position-relative">
                <div ref={leftRef} className="ais-left-sticky">
                  <p className="ais-heading mt-5">
                    Driving Innovation and Growth <br /> through Artificial
                    Intelligence
                  </p>
                </div>
              </div>

              {/* RIGHT column (equal width) */}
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
          </>
          {/* end sticky block */}
        </div>
      </section>
    </div>
  );
}
