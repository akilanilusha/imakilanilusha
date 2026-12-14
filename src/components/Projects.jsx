
import React, { useState } from "react";

/* ===================== ASSETS ===================== */
import GarageManagementImage from "../assets/projectsImages/iot.png";
import ElephantDetect from "../assets/projectsImages/elephnat.png";
import KaleProducts from "../assets/projectsImages/kaleproducts.png";
import GoldsmithVideo from "../assets/projectsImages/goldsmith.mp4";
import FlavorFiestVideo from "../assets/projectsImages/ff.mp4";
import Tour from "../assets/projectsImages/tour.png";
import Learnlanka from "../assets/projectsImages/learnlanka.png";

/* ===================== PROJECT DATA ===================== */

const projects = [

  /* ==========================================
     PROFESSIONAL EXPERIENCE - CREATIVE SOFTWARE
  ========================================== */

  {
    id: 1,
    title: "Xtranet – Travel Management Platform",
    description:
      "A new travel management platform inspired by Bokun, developed from the ground up.",

    fullDescription:
      "Xtranet is a travel management platform inspired by Bokun, initiated during my Software Engineer Internship at Creative Software. I participated in the development journey from the initial product concept, requirements gathering and system planning through architecture design, implementation and testing. This project provided valuable experience in understanding and participating in the complete Software Development Life Cycle (SDLC).",

    category: "Full Stack",
    status: "Professional Experienceing",
    latest: true,

    company: "Creative Software",
    role: "Software Engineer Intern",

    responsibilities: [
      "Participated in initial requirements gathering and business analysis.",
      "Contributed to system architecture and database design.",
      "Worked on frontend and backend development.",
      "Implemented application features and API integrations.",
      "Participated in testing, debugging and deployment preparation.",
      "Collaborated with the development team throughout the SDLC."
    ],

    workflow: [
      "Requirements Analysis",
      "System Design",
      "Database Design",
      "Development",
      "Testing",
      "Deployment Preparation"
    ],

    tech: [
      ".NET",
      "React",
      "TypeScript",
      "SQL Server",
      "Clean Architecture",
      "Azure DevOps"
    ],

    learnings: [
      "Understanding the complete software development lifecycle.",
      "Designing and developing a software product from scratch.",
      "Working with real-world application architecture.",
      "Collaborating within a professional software engineering team."
    ],
  },

  {
    id: 2,
    title: "BookNordics / BookLanka – Travel Commerce Platform",
    description:
      "Contributed to a travel and tourism commerce platform during my Software Engineer Internship at Creative Software.",

    fullDescription:
      "Worked as a Software Engineer Intern at Creative Software, contributing to the BookNordics / BookLanka travel and tourism commerce platform. Gained hands-on experience in real-world software development, frontend and backend implementation, API integrations, and automation of data extraction processes. Worked collaboratively with an engineering team and gained exposure to professional development workflows.",

    category: "Full Stack",
    status: "Professional Experience",

    company: "Creative Software",
    role: "Software Engineer Intern",

    responsibilities: [
      "Contributed to the development of the BookNordics / BookLanka platform.",
      "Worked on application development using modern frontend and backend technologies.",
      "Worked with API integrations and external services.",
      "Developed automation and data extraction solutions using Playwright.",
      "Collaborated with team members using professional development workflows."
    ],

    tech: [
      ".NET",
      "React",
      "TypeScript",
      "Playwright",
      "Azure DevOps",
      "API Integration"
    ],

    learnings: [
      "Experience working on a real-world commercial software platform.",
      "Understanding API integrations and external service communication.",
      "Browser automation and data extraction using Playwright.",
      "Working with collaborative development workflows."
    ],
  },

  {
    id: 3,
    title: "LearnLanka - Learning Platform UI",
    description:
      "A modern and user-friendly interface for an educational learning platform.",

    fullDescription:
      "LearnLanka is an educational platform UI project focused on creating a modern, responsive and user-friendly learning experience. The project emphasizes clean interface design, reusable components, layout consistency and usability across different screen sizes.",

    image: Learnlanka,
    category: "Frontend",
    latest: true,

    responsibilities: [
      "Developed user interface components.",
      "Worked on responsive layouts and page structures.",
      "Focused on consistent design and user experience.",
      "Improved interface usability and visual presentation."
    ],

    tech: [
      "React",
      "Tailwind CSS",
      "UI Development",
      "Responsive Design"
    ],

    learnings: [
      "Creating reusable frontend components.",
      "Building responsive user interfaces.",
      "Improving UI consistency and usability."
    ],
  },

  /* ==========================================
     PERSONAL & UNIVERSITY PROJECTS
  ========================================== */

  {
    id: 4,
    title: "AI & IoT-Based Elephant Detection & Railway Safety System",
    description:
      "An AI and IoT-based system using thermal cameras to detect elephants near railway tracks.",

    fullDescription:
      "An innovative AI and IoT-based wildlife safety system designed to reduce elephant accidents on railway tracks in Sri Lanka. The system uses a thermal camera to monitor railway surroundings and detect elephants even in low-light and nighttime conditions. AI-based object detection models identify elephants in real time. Upon detection, the system activates a bee sound deterrent to safely guide elephants away from danger zones.",

    image: ElephantDetect,
    category: "AI & ML",
    status: "Reasearch Based",
    // latest: true,

    tech: [
      "AI Object Detection",
      "Thermal Camera",
      "IoT",
      "Sound-Based Deterrent",
      "WebSockets"
    ],
  },

  {
    id: 5,
    title: "Tourism Management System (University Final Project)",
    description:
      "A smart tourism management system with route planning and cost estimation.",

    fullDescription:
      "A comprehensive tourism management system developed as a final-year university group project. Tourists can plan and book customized tours using Google Maps API for route calculation and cost estimation.",

    image: Tour,
    category: "Full Stack",
    // status: "Ongoing",
    // latest: true,

    tech: [
      "Google Maps API",
      "Spring Boot",
      "React.js",
      "Shadcn UI"
    ],
  },

  {
    id: 6,
    title: "IoT Based Garage Management System",
    description:
      "A smart garage management system using ESP32 and ultrasonic sensors.",

    fullDescription:
      "An IoT-based garage management system that detects parking slot availability and automatically assigns slots using ESP32 and ultrasonic sensors.",

    image: GarageManagementImage,
    category: "Backend",

    tech: [
      "ESP32",
      "Ultrasonic Sensors",
      "Wi-Fi",
      "ASP.NET",
      "C#"
    ],
  },

  {
    id: 7,
    title: "Kale Products – E-Commerce Website",
    description:
      "A production-ready e-commerce website developed for a real business.",

    fullDescription:
      "A full-featured e-commerce website developed using Next.js and Tailwind CSS with a focus on performance and SEO.",

    image: KaleProducts,
    category: "Frontend",

    tech: [
      "Next.js",
      "Tailwind CSS",
      "Node.js"
    ],
  },

  {
    id: 8,
    title: "Jewellery Shop E-Commerce & Management System",
    description:
      "A jewellery e-commerce and management system with secure payments.",

    fullDescription:
      "A jewellery shop e-commerce system developed using PHP MVC architecture with PayPal payment integration.",

    video: GoldsmithVideo,
    category: "Full Stack",

    tech: [
      "PHP",
      "MVC Architecture",
      "MySQL",
      "PayPal"
    ],
  },

  {
    id: 9,
    title: "FlavorFiest – Hotel Food Ordering & Management System",
    description:
      "A hotel food ordering and management system for digital food orders.",

    fullDescription:
      "FlavorFiest allows hotel guests to place food orders online while admins manage menus and orders efficiently. Built using HTML, Bootstrap, jQuery, JavaScript, PHP, and PHPMailer.",

    video: FlavorFiestVideo,
    category: "Full Stack",
    // latest: true,

    tech: [
      "HTML",
      "Bootstrap",
      "jQuery",
      "JavaScript",
      "PHP",
      "PHPMailer"
    ],
  },
];

/* ===================== CATEGORIES ===================== */

const categories = [
  "All Projects",
  "Frontend",
  "Backend",
  "Full Stack",
  "AI & ML",
];

/* ===================== COMPONENT ===================== */

function Projects() {

  const [active, setActive] = useState("All Projects");
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const filteredProjects =
    active === "All Projects"
      ? projects
      : projects.filter((p) => p.category === active);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 3);

  /* ===================== PROJECT MEDIA ===================== */

  const ProjectMedia = ({ project, modal = false }) => {

    const mediaClass = modal
      ? "w-full h-64 md:h-80 object-cover"
      : "w-full h-52 object-cover";

    if (project.video) {
      return (
        <video
          src={project.video}
          controls={modal}
          muted
          loop={!modal}
          autoPlay={!modal}
          playsInline
          className={mediaClass}
        />
      );
    }

    if (project.image) {
      return (
        <img
          src={project.image}
          alt={project.title}
          className={mediaClass}
        />
      );
    }

    return (
      <div
        className={`${mediaClass} bg-gradient-to-br from-orange-50 to-orange-100
                    flex items-center justify-center p-8`}
      >
        <h3 className="text-xl md:text-3xl font-bold text-orange-500 text-center">
          {project.title.split("–")[0]}
        </h3>
      </div>
    );
  };

  /* ===================== MAIN UI ===================== */

  return (

    <section className="w-full py-24" id="projects">

      <div className="h-px w-full bg-orange-300 mb-4"></div>

      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION TITLE */}

        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-4xl font-semibold text-gray-800">
            My Projects
          </h2>

          <p className="mt-4 text-gray-500">
            A selection of projects showcasing my professional experience,
            technical expertise and software development journey.
          </p>

        </div>

        {/* CATEGORY FILTERS */}

        <div className="flex flex-wrap justify-center gap-4 mt-12">

          {categories.map((cat) => (

            <button
              key={cat}
              onClick={() => {
                setActive(cat);
                setShowAll(false);
              }}
              className={`px-6 py-2 rounded-full text-sm font-medium
                transition-all duration-300
                ${
                  active === cat
                    ? "bg-orange-500 text-white shadow-md"
                    : "text-gray-600 hover:text-orange-500 hover:bg-orange-50"
                }`}
            >
              {cat}
            </button>

          ))}

        </div>

        {/* PROJECT GRID */}

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
                     gap-10 mt-16"
        >

          {visibleProjects.map((project) => (

            <div
              key={project.id}
              className="relative bg-white dark:bg-surface rounded-3xl shadow-xl
                         overflow-hidden transition-all duration-300
                         hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* PROJECT BADGES */}

              {project.status && (
                <span
                  className="absolute top-4 left-4 z-10 px-3 py-1
                             text-xs font-medium rounded-full
                             bg-yellow-100 text-yellow-700"
                >
                  {project.status}
                </span>
              )}

              {project.latest && (
                <span
                  className="absolute top-4 right-4 z-10 px-3 py-1
                             text-xs font-medium rounded-full
                             bg-red-500 text-white"
                >
                  Latest
                </span>
              )}

              {/* PROJECT IMAGE */}

              <ProjectMedia project={project} />

              {/* PROJECT DETAILS */}

              <div className="p-6">

                <h3 className="text-xl font-semibold text-gray-800">
                  {project.title}
                </h3>

                {project.company && (
                  <p className="mt-2 text-xs font-medium text-orange-500">
                    {project.company} · {project.role}
                  </p>
                )}

                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  {project.description}
                </p>

                {/* TECHNOLOGIES */}

                <div className="flex flex-wrap gap-2 mt-5">

                  {project.tech.map((tech, index) => (

                    <span
                      key={index}
                      className="px-3 py-1 text-xs rounded-full
                                 bg-orange-100 text-orange-600 font-medium"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* VIEW DETAILS */}

                <button
                  onClick={() => setSelectedProject(project)}
                  className="mt-6 text-sm font-semibold
                             text-orange-500 hover:text-orange-700
                             transition-colors"
                >
                  View Project Details →
                </button>

              </div>

            </div>

          ))}

        </div>

        {/* SHOW MORE / LESS */}

        {filteredProjects.length > 3 && (

          <div className="flex justify-center mt-14">

            <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3 rounded-full text-sm font-semibold
                         bg-orange-500 text-white hover:bg-orange-600
                         transition shadow-md"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>

          </div>

        )}

      </div>

      {/* ==========================================
          SINGLE PROJECT DETAIL MODAL
      ========================================== */}

      {selectedProject && (

        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm
                     flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >

          <div
            className="relative bg-white dark:bg-surface rounded-3xl max-w-4xl w-full
                       max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}

            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 z-20
                         bg-white dark:bg-gray-100 rounded-full w-10 h-10
                         shadow-lg text-xl text-gray-700
                         hover:bg-gray-100 transition"
              aria-label="Close project details"
            >
              ✕
            </button>

            {/* PROJECT MEDIA */}

            <ProjectMedia
              project={selectedProject}
              modal={true}
            />

            {/* MODAL CONTENT */}

            <div className="p-6 md:p-10">

              {/* CATEGORY AND STATUS */}

              <div className="flex flex-wrap gap-2 mb-5">

                <span
                  className="px-3 py-1 rounded-full bg-orange-100
                             text-orange-600 text-xs font-semibold"
                >
                  {selectedProject.category}
                </span>

                {selectedProject.status && (

                  <span
                    className="px-3 py-1 rounded-full bg-gray-100
                               text-gray-600 text-xs font-semibold"
                  >
                    {selectedProject.status}
                  </span>

                )}

              </div>

              {/* PROJECT TITLE */}

              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                {selectedProject.title}
              </h2>

              {/* COMPANY AND ROLE */}

              {selectedProject.company && (

                <div className="mt-4 flex flex-wrap items-center gap-2">

                  <span className="text-sm font-semibold text-orange-500">
                    {selectedProject.company}
                  </span>

                  <span className="text-gray-400">•</span>

                  <span className="text-sm text-gray-500">
                    {selectedProject.role}
                  </span>

                </div>

              )}

              {/* PROJECT OVERVIEW */}

              <div className="mt-8">

                <h3 className="text-lg font-semibold text-gray-900">
                  Project Overview
                </h3>

                <p className="mt-3 text-gray-600 leading-7 text-sm md:text-base">
                  {selectedProject.fullDescription}
                </p>

              </div>

              {/* MY CONTRIBUTIONS */}

              {selectedProject.responsibilities?.length > 0 && (

                <div className="mt-9">

                  <h3 className="text-lg font-semibold text-gray-900">
                    My Contributions
                  </h3>

                  <ul className="mt-5 space-y-3">

                    {selectedProject.responsibilities.map((item, index) => (

                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm
                                   text-gray-600 leading-relaxed"
                      >

                        <span className="text-orange-500 font-bold text-lg">
                          ▹
                        </span>

                        <span>{item}</span>

                      </li>

                    ))}

                  </ul>

                </div>

              )}

              {/* DEVELOPMENT LIFECYCLE */}

              {selectedProject.workflow?.length > 0 && (

                <div className="mt-9">

                  <h3 className="text-lg font-semibold text-gray-900">
                    Development Lifecycle
                  </h3>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5">

                    {selectedProject.workflow.map((item, index) => (

                      <div
                        key={index}
                        className="p-4 rounded-xl bg-gray-50
                                   border border-gray-100"
                      >

                        <div className="text-orange-500 text-xs font-bold mb-2">
                          STEP {index + 1}
                        </div>

                        <p className="text-sm font-medium text-gray-700">
                          {item}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

              )}

              {/* TECHNOLOGIES */}

              <div className="mt-9">

                <h3 className="text-lg font-semibold text-gray-900">
                  Technologies & Tools
                </h3>

                <div className="flex flex-wrap gap-2 mt-5">

                  {selectedProject.tech.map((tech, index) => (

                    <span
                      key={index}
                      className="px-4 py-2 rounded-lg bg-orange-50
                                 text-orange-600 text-sm font-medium"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

              </div>

              {/* KEY LEARNINGS */}

              {selectedProject.learnings?.length > 0 && (

                <div className="mt-9">

                  <h3 className="text-lg font-semibold text-gray-900">
                    Key Learnings
                  </h3>

                  <ul className="mt-5 space-y-3">

                    {selectedProject.learnings.map((item, index) => (

                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm
                                   text-gray-600"
                      >

                        <span className="text-green-500">✓</span>

                        <span>{item}</span>

                      </li>

                    ))}

                  </ul>

                </div>

              )}

              {/* PROJECT LINKS */}

              {(selectedProject.github || selectedProject.demo) && (

                <div className="flex flex-wrap gap-4 mt-10 pt-7 border-t">

                  {selectedProject.github && (

                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl bg-gray-900 dark:bg-white/10
                                 text-white text-sm font-medium
                                 hover:bg-gray-700 dark:hover:bg-white/20 transition"
                    >
                      GitHub →
                    </a>

                  )}

                  {selectedProject.demo && (

                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl bg-orange-500
                                 text-white text-sm font-medium
                                 hover:bg-orange-600 transition"
                    >
                      Live Demo →
                    </a>

                  )}

                </div>

              )}

            </div>

          </div>

        </div>

      )}

    </section>

  );

}

export default Projects;
