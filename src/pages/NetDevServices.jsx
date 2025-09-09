// src/pages/NetDevServices.jsx
import React, { useEffect, useRef } from "react";
import "../styles/AIServices.css";

// Reuse existing visuals or swap to NetDev-specific ones if you have them
import ServicesHero from "../assets/services/serviceshero.png";
import NetDevImage from "../assets/services/NetDevServicesImage.png"; // placeholder; replace with a NetDev visual when available
import ContentImage from "../assets/services/ContentImage.png";

export default function NetDevServices() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const lastTargetRef = useRef(null);

  // ---- Content (NetDev flavored) ----
  const items = [
    {
      title: `Network Automation`,
      body: "(Ansible / Nornir) We codify network changes with playbooks and pipelines—removing manual CLI drift, adding peer review, and enabling safe, repeatable rollouts across vendors.",
    },
    {
      title: "SDN & Cloud Networking",
      body: "From data center fabrics (ACI/EVPN) to VPC/VNet design on AWS, Azure, and GCP, we build programmable networks with policy-based segmentation and scale.",
    },
    {
      title: "Observability & Performance (NPM)",
      body: "Streaming telemetry, NetFlow/IPFIX, SNMP, and synthetic probes feed SLOs and alerting—so latency, loss, and jitter get fixed before users feel pain.",
    },
    {
      title: "Security, SASE & Zero Trust",
      body: "Identity-aware access, microsegmentation, and secure edge (ZTNA, SWG, CASB) keep users protected everywhere—without sacrificing performance.",
    },
    {
      title: "Infrastructure as Code for Networks",
      body: "We use Terraform and GitOps to version topologies and policies. Changes are tested, validated, and promoted through environments with auditability.",
    },
    {
      title: "NetDev in Enterprise Transformation",
      body: "We align platform engineering, guardrails, and golden paths—turning the network into a product with APIs, self-service, and automated governance.",
    },
    {
      title: "Maintenance & Support",
      body: "Providing continuous monitoring, updates, and support to ensure long-term application stability.",
    },
    {
      title: "Custom Solutions",
      body: "Delivering tailored .NET applications that solve specific industry challenges and drive innovation.",
    },
  ];

  // Sticky should stop when the last item with this title finishes
  const targetTitle = "Custom Solutions";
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
            <div className="col-12 col-md-8">
              <p className="ais-hero-eyebrow text-uppercase fw-bolder">
                .Net Development
              </p>
              <p className="ais-hero-title">
                Driving smarter business solutions with .NET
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
                .NET Development
              </h1>
              <hr />
              <h2 className="ais-band-title">How Silmun Drives .NET Success</h2>
              <p className="ais-band-body">
                <span className="fw-bolder">.NetDev</span> a robust framework
                for building secure, scalable, and high-performance
                applications. We help businesses implement .NET solutions to
                develop enterprise-grade web, desktop, and mobile applications.
                From architecture design to deployment, our .NET services ensure
                reliability, efficiency, and seamless integration with existing
                systems. By combining technology with strategy, we enable
                companies to deliver impactful solutions that drive growth and
                operational excellence.
              </p>
            </div>

            {/* RIGHT: image with hover-zoom */}
            <div className="col-12 col-lg-6 mb-5">
              <div className="ais-zoom-wrap">
                <img
                  src={NetDevImage}
                  alt="Network Automation / NetDev"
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
                  Boosting Productivity and Growth through <br /> .NET
                  Development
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
