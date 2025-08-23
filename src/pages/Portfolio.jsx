import React, { useCallback, useState } from "react";
import { useSpring, animated as Animated } from "@react-spring/web";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import "../styles/Portfolio.css";
import PortfolioHeroImage from "../assets/portfolio/portfolioHero.svg";
import ProjectImage from "../assets/portfolio/Project.svg";

function Portfolio() {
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

  // State for active filter
  const [activeFilter, setActiveFilter] = useState("All");

  // Project data with categories and single image
  const projects = [
    // Ecommerce
    {
      id: 1,
      title: "Online Retail Platform",
      description: "A comprehensive e-commerce solution with real-time inventory tracking, seamless payment integration, and personalized user recommendations. Improved customer retention by 35% through AI-driven marketing tools. Scalable architecture supports high traffic volumes. Built with React and Node.js. Deployed on AWS for reliability.",
      category: "Ecommerce",
      image: ProjectImage,
    },
    {
      id: 2,
      title: "Marketplace App",
      description: "A multi-vendor marketplace with secure payment gateways and advanced search filters. Enhanced user experience with mobile-first design. Reduced cart abandonment by 20%. Integrated logistics tracking. Built with Flutter and Firebase.",
      category: "Ecommerce",
      image: ProjectImage,
    },
    {
      id: 3,
      title: "Subscription Commerce",
      description: "A subscription-based platform for curated products, featuring automated billing and customer analytics. Increased subscriber retention by 40%. Streamlined onboarding with intuitive UI. Hosted on Google Cloud. Built with Vue.js and Stripe.",
      category: "Ecommerce",
      image: ProjectImage,
    },
    {
      id: 4,
      title: "B2B Ecommerce Portal",
      description: "A B2B platform for bulk ordering with dynamic pricing and inventory management. Improved order processing speed by 30%. Integrated ERP systems for seamless operations. Built with Angular and .NET. Deployed on Azure.",
      category: "Ecommerce",
      image: ProjectImage,
    },
    {
      id: 5,
      title: "Retail Analytics Dashboard",
      description: "An analytics tool for e-commerce businesses, providing insights into sales trends and customer behavior. Reduced churn by 25% with predictive analytics. Built with Python and Power BI. Cloud-based data storage. Customizable reporting features.",
      category: "Ecommerce",
      image: ProjectImage,
    },
    // Education
    {
      id: 6,
      title: "Learning Management System",
      description: "A robust LMS for online courses with interactive quizzes and progress tracking. Improved student engagement by 45%. Supports SCORM standards. Built with Moodle and PHP. Hosted on AWS with high availability.",
      category: "Education",
      image: ProjectImage,
    },
    {
      id: 7,
      title: "Virtual Classroom Platform",
      description: "A video-based learning platform with real-time collaboration tools. Enhanced teacher-student interaction by 50%. Integrated with Zoom APIs. Built with React and WebRTC. Scalable cloud infrastructure.",
      category: "Education",
      image: ProjectImage,
    },
    {
      id: 8,
      title: "Edu Analytics Tool",
      description: "A data-driven platform for tracking student performance and predicting outcomes. Improved graduation rates by 15%. Built with Python and Tableau. Secure data handling. Custom dashboards for educators.",
      category: "Education",
      image: ProjectImage,
    },
    {
      id: 9,
      title: "E-Learning Mobile App",
      description: "A mobile app for on-the-go learning with offline content access. Increased course completion rates by 30%. Built with React Native. Integrated with Firebase for push notifications. User-friendly interface.",
      category: "Education",
      image: ProjectImage,
    },
    {
      id: 10,
      title: "Language Learning Portal",
      description: "An interactive platform for language learning with speech recognition. Improved fluency scores by 40%. Built with Angular and AWS Lex. Supports multiple languages. Gamified learning experience.",
      category: "Education",
      image: ProjectImage,
    },
    // Energy
    {
      id: 11,
      title: "Smart Grid Monitoring",
      description: "A real-time monitoring system for energy grids with predictive maintenance. Reduced downtime by 25%. Built with IoT and Python. Hosted on Azure. Integrated with SCADA systems.",
      category: "Energy",
      image: ProjectImage,
    },
    {
      id: 12,
      title: "Solar Panel Analytics",
      description: "A platform for optimizing solar panel performance with AI-driven insights. Increased energy output by 20%. Built with Python and TensorFlow. Cloud-based data storage. Real-time alerts.",
      category: "Energy",
      image: ProjectImage,
    },
    {
      id: 13,
      title: "Energy Trading Platform",
      description: "A blockchain-based platform for peer-to-peer energy trading. Improved transaction transparency by 30%. Built with Ethereum and Node.js. Secure and scalable. User-friendly interface.",
      category: "Energy",
      image: ProjectImage,
    },
    {
      id: 14,
      title: "Wind Farm Management",
      description: "A management system for wind farms with real-time performance tracking. Reduced maintenance costs by 15%. Built with Java and AWS. Integrated IoT sensors. Custom analytics dashboards.",
      category: "Energy",
      image: ProjectImage,
    },
    {
      id: 15,
      title: "Energy Efficiency App",
      description: "A mobile app for monitoring household energy usage with optimization tips. Reduced consumption by 20%. Built with Flutter and Firebase. User-friendly design. Real-time data sync.",
      category: "Energy",
      image: ProjectImage,
    },
    // Food
    {
      id: 16,
      title: "Food Delivery Platform",
      description: "A food delivery app with real-time order tracking and driver optimization. Improved delivery times by 30%. Built with React Native and Node.js. Integrated payment gateways. Scalable backend.",
      category: "Food",
      image: ProjectImage,
    },
    {
      id: 17,
      title: "Restaurant Management",
      description: "A system for managing restaurant operations, including reservations and inventory. Increased efficiency by 25%. Built with Python and Django. Cloud-based. Custom reporting tools.",
      category: "Food",
      image: ProjectImage,
    },
    {
      id: 18,
      title: "Recipe Sharing App",
      description: "A social platform for sharing and discovering recipes with AI suggestions. Boosted user engagement by 40%. Built with React and Firebase. Supports multimedia uploads. Community-driven.",
      category: "Food",
      image: ProjectImage,
    },
    {
      id: 19,
      title: "Food Supply Chain",
      description: "A blockchain-based solution for tracking food supply chains. Improved traceability by 35%. Built with Hyperledger and Node.js. Secure data management. Real-time updates.",
      category: "Food",
      image: ProjectImage,
    },
    {
      id: 20,
      title: "Nutrition Tracker",
      description: "A mobile app for tracking dietary habits with personalized recommendations. Improved user health outcomes by 20%. Built with Flutter and AWS. Integrated with wearables. User-friendly UI.",
      category: "Food",
      image: ProjectImage,
    },
    // Health
    {
      id: 21,
      title: "Telemedicine Platform",
      description: "A secure telemedicine platform with video consultations and EHR integration. Improved patient access by 50%. Built with React and AWS. HIPAA-compliant. Scalable infrastructure.",
      category: "Health",
      image: ProjectImage,
    },
    {
      id: 22,
      title: "Patient Monitoring System",
      description: "A real-time patient monitoring system with IoT integration. Reduced response times by 30%. Built with Python and Azure. Secure data handling. Custom alerts for healthcare providers.",
      category: "Health",
      image: ProjectImage,
    },
    {
      id: 23,
      title: "Health Analytics Dashboard",
      description: "An analytics platform for healthcare providers with predictive modeling. Improved patient outcomes by 25%. Built with Python and Power BI. Cloud-based. Customizable reports.",
      category: "Health",
      image: ProjectImage,
    },
    {
      id: 24,
      title: "Mental Health App",
      description: "A mobile app for mental health support with guided meditation and chat features. Increased user engagement by 35%. Built with React Native and Firebase. Secure and private.",
      category: "Health",
      image: ProjectImage,
    },
    {
      id: 25,
      title: "Pharmacy Management",
      description: "A system for managing pharmacy inventory and prescriptions. Reduced errors by 20%. Built with Java and MySQL. Cloud-hosted. Integrated with e-prescription systems.",
      category: "Health",
      image: ProjectImage,
    },
    // Legal
    {
      id: 26,
      title: "Case Management System",
      description: "A platform for managing legal cases with document automation. Improved efficiency by 30%. Built with Python and Django. Secure cloud storage. Custom workflows for law firms.",
      category: "Legal",
      image: ProjectImage,
    },
    {
      id: 27,
      title: "Contract Automation Tool",
      description: "An AI-driven tool for generating and reviewing contracts. Reduced drafting time by 40%. Built with Python and AWS Lex. Secure and scalable. Integrated with e-signature APIs.",
      category: "Legal",
      image: ProjectImage,
    },
    {
      id: 28,
      title: "Legal Research Platform",
      description: "A search engine for legal precedents and case law. Improved research speed by 35%. Built with Elasticsearch and Node.js. Cloud-based. User-friendly interface.",
      category: "Legal",
      image: ProjectImage,
    },
    {
      id: 29,
      title: "Compliance Tracking",
      description: "A system for tracking regulatory compliance for businesses. Reduced audit times by 25%. Built with Java and Azure. Secure data handling. Custom reporting features.",
      category: "Legal",
      image: ProjectImage,
    },
    {
      id: 30,
      title: "Client Portal",
      description: "A secure portal for law firm clients to access case updates. Improved client satisfaction by 30%. Built with React and Firebase. Secure authentication. Real-time notifications.",
      category: "Legal",
      image: ProjectImage,
    },
    // Real Estate
    {
      id: 31,
      title: "Property Listing Platform",
      description: "A platform for real estate listings with advanced search and virtual tours. Increased sales by 25%. Built with React and Node.js. Integrated with Google Maps. Scalable backend.",
      category: "Real Estate",
      image: ProjectImage,
    },
    {
      id: 32,
      title: "Rental Management System",
      description: "A system for managing rental properties and tenant communications. Reduced vacancies by 20%. Built with Python and Django. Cloud-hosted. Automated payment processing.",
      category: "Real Estate",
      image: ProjectImage,
    },
    {
      id: 33,
      title: "Real Estate CRM",
      description: "A CRM for real estate agents with lead tracking and automation. Improved conversion rates by 30%. Built with Salesforce and JavaScript. Cloud-based. Custom workflows.",
      category: "Real Estate",
      image: ProjectImage,
    },
    {
      id: 34,
      title: "Property Valuation Tool",
      description: "An AI-driven tool for real-time property valuations. Improved accuracy by 25%. Built with Python and TensorFlow. Cloud-hosted. Integrated with market data APIs.",
      category: "Real Estate",
      image: ProjectImage,
    },
    {
      id: 35,
      title: "Virtual Tour App",
      description: "A mobile app for 3D virtual property tours. Increased buyer engagement by 40%. Built with React Native and WebGL. Supports VR headsets. User-friendly interface.",
      category: "Real Estate",
      image: ProjectImage,
    },
    // Recruitment
    {
      id: 36,
      title: "Talent Acquisition Platform",
      description: "A platform for streamlining hiring with AI candidate matching. Reduced hiring time by 40%. Built with React and Node.js. Integrated with LinkedIn APIs. Scalable cloud infrastructure.",
      category: "Recruitment",
      image: ProjectImage,
    },
    {
      id: 37,
      title: "Job Board Portal",
      description: "A job board with advanced filtering and resume management. Increased applicant quality by 30%. Built with Angular and Firebase. Cloud-hosted. User-friendly design.",
      category: "Recruitment",
      image: ProjectImage,
    },
    {
      id: 38,
      title: "Applicant Tracking System",
      description: "An ATS for managing recruitment pipelines. Improved efficiency by 35%. Built with Python and Django. Secure data handling. Custom reporting for HR teams.",
      category: "Recruitment",
      image: ProjectImage,
    },
    {
      id: 39,
      title: "Employee Onboarding App",
      description: "A mobile app for streamlining employee onboarding processes. Reduced onboarding time by 25%. Built with Flutter and Firebase. Integrated with HR systems. User-friendly UI.",
      category: "Recruitment",
      image: ProjectImage,
    },
    {
      id: 40,
      title: "Recruitment Analytics",
      description: "An analytics platform for optimizing recruitment strategies. Improved hiring success by 20%. Built with Python and Power BI. Cloud-based. Custom dashboards for HR.",
      category: "Recruitment",
      image: ProjectImage,
    },
  ];

  // Filter projects based on active category
  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  // Filter categories
  const categories = [
    "All",
    "Ecommerce",
    "Education",
    "Energy",
    "Food",
    "Health",
    "Legal",
    "Real Estate",
    "Recruitment",
  ];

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
          style={{ backgroundImage: `url(${PortfolioHeroImage})` }}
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
                Portfolio
              </h1>
              <p
                className="hero__subtitle text-start mb-5"
                style={{ color: "#fff" }}
              >
                Innovation, execution, results. Have a look at our selected work to see how we bring bold ideas to market.
              </p>
            </Animated.div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section projects-section">
        <div className="container-fluid mt-5 mb-5">
          {/* Filter Buttons */}
          <div className="row mb-4">
            <div className="col-12 filter-buttons">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`filter-btn ${activeFilter === category ? "active" : ""}`}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          {/* Project Cards */}
          <div className="row">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="col-12 mb-4">
                <div className={`project-card ${index % 2 === 0 ? "bg-light" : "bg-white"}`}>
                  <div className={`card-top ${index % 2 === 0 ? "image-left" : "image-right"}`}>
                    <div className="project-image">
                      <img src={project.image} alt={project.title} />
                    </div>
                    <div className="project-content">
                      <h3 className="project-title">{project.title}</h3>
                      <div className="description">
                        <p>{project.description}</p>
                      </div>
                      <button className="read-more-btn">Read More</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Portfolio;