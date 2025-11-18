import React, { useEffect, useRef, useState } from "react";
import {
  FaAward,
  FaBriefcase,
  FaBuilding,
  FaCalendarAlt,
  FaChartLine,
  FaChevronRight,
  FaCode,
  FaDatabase,
  FaMapMarkerAlt,
  FaUsers,
} from "react-icons/fa";

const Experience = () => {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const observerRef = useRef();

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems(
              (prev) => new Set([...prev, entry.target.dataset.index])
            );
          }
        });
      },
      { threshold: 0.3 }
    );

    return () => observerRef.current?.disconnect();
  }, []);

  const experienceData = {
    company: "DocitHealth",
    role: "React JS Developer",
    type: "Product-Based Company",
    location: "Virtual",
    duration: "4 Years",
    period: "2021 - Present",

    description:
      "Serving as a core frontend developer for DocitHealth’s Hospital Information & Management System (HIMS), delivering enterprise-grade modules used by doctors, nurses, ICU staff, lab technicians, billing teams, and administrative departments. Contributed to modernizing the UI architecture, building reusable component libraries, implementing complex form engines, developing real-time ICU monitoring dashboards, and optimizing overall performance across the platform. Played a major role in improving scalability, enhancing user workflows, and ensuring smooth operations in mission-critical healthcare environments.",

    achievements: [
      {
        icon: <FaChartLine className="text-orange-500" />,
        title: "Performance Optimization",
        description:
          "Improved overall system performance by applying memoization, code splitting, lazy loading, advanced caching mechanisms, and API optimization across large hospital modules — resulting in faster load times, smoother rendering, and significantly improved user experience.",
        metric: "40% faster",
      },
      {
        icon: <FaUsers className="text-orange-500" />,
        title: "User Experience",
        description:
          "Partnered with clinicians, nurses, and operational teams to redesign workflows for OPD, IPD, Emergency, Billing, Laboratory, and Pharmacy modules, improving usability, reducing clicks, and delivering a more intuitive hospital workflow experience.",
        metric: "Across 6 major modules",
      },
      {
        icon: <FaCode className="text-orange-500" />,
        title: "Component Library",
        description:
          "Developed a robust reusable component library including React Hook Form–based inputs, search dropdowns, date/time pickers, validators, dynamic form fields, and layout utilities — accelerating development speed and standardizing UI/UX across the entire platform.",
        metric: "50+ reusable components",
      },
      {
        icon: <FaDatabase className="text-orange-500" />,
        title: "Real-time Integration",
        description:
          "Built real-time ICU monitoring dashboards using HL7 protocol with live vitals: ECG waveforms, SpO2, heart rate, BP, respiratory rate, and temperature. Implemented HTML5 Canvas visualizations with smooth animations and fail-safe data handling.",
        metric: "Live HL7 data",
      },
    ],

    technologies: [
      { name: "React.js", level: 95, color: "bg-blue-500" },
      { name: "Redux", level: 70, color: "bg-purple-500" },
      { name: "JavaScript", level: 92, color: "bg-yellow-500" },
      { name: "TypeScript", level: 60, color: "bg-blue-600" },
      { name: "Material-UI", level: 88, color: "bg-indigo-500" },
      { name: "Tailwind CSS", level: 90, color: "bg-teal-500" },
      { name: "HTML5 Canvas", level: 85, color: "bg-red-500" },
      { name: "React Hook Form", level: 88, color: "bg-green-500" },
    ],

    responsibilities: [
      "Developed scalable and responsive UI architectures for OPD, IPD, ICU, Billing, Laboratory, Radiology, and Pharmacy modules.",
      "Implemented real-time ICU patient monitoring dashboards with HL7 protocol and Canvas-based waveform rendering.",
      "Created reusable form systems, search dropdowns, dynamic validation structures, and input components using React Hook Form.",
      "Enhanced performance using memoization, virtualization, code splitting, lazy loading, and optimized component rendering.",
      "Integrated REST APIs and WebSocket-based live data streams with proper error handling and fallback strategies.",
      "Collaborated closely with backend, QA, product managers, and healthcare experts to understand real hospital workflows.",
      "Mentored junior developers, reviewed code, improved coding standards, and helped scale the development process.",
      "Designed and maintained a shared component library improving UI consistency and reducing development time across teams.",
    ],
  };

  const timelineEvents = [
    {
      year: "2021",
      title: "Started at DocitHealth",
      description:
        "Started my career at DocitHealth as a React JS Developer, contributing to the hospital management system (HIMS). Gained hands-on experience in building reusable UI components, integrating complex APIs, understanding healthcare workflows, and collaborating with cross-functional teams. This role laid the foundation for my growth in healthcare technology, performance optimization, and enterprise-level frontend development.",
      icon: <FaBriefcase className="text-orange-500" />,
    },
    {
      year: "2022",
      title: "React Hook Form–Based Reusable Form Components",
      description:
        "Developed a reusable form component library using React Hook Form, including date pickers, time pickers, search dropdowns, search bars, dropdowns, and MUI-based input fields for scalable and maintainable forms.",
      icon: <FaCode className="text-orange-500" />,
    },
    {
      year: "2023",
      title: "ICU Monitoring System",
      description:
        "Developed a real-time ICU patient monitoring system with HL7 integration, displaying vital parameters such as heart rate, ECG waveform, SpO₂, respiration rate, blood pressure, and temperature using Canvas-based live visualization.",
      icon: <FaChartLine className="text-orange-500" />,
    },
    {
      year: "2024",
      title: "Performance & Scalability",
      description:
        "Improved application performance and scalability by implementing advanced optimization strategies, including memoization, code-splitting, lazy loading, API response caching, and reusable component library architecture. Enhanced rendering efficiency, reduced bundle size, and improved overall user experience across large-scale modules.",
      icon: <FaAward className="text-orange-500" />,
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-black via-gray-900 to-gray-800 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500 rounded-full opacity-10 animate-pulse"></div> */}
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-400 rounded-full opacity-5 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-orange-600 rounded-full opacity-10 animate-ping"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        {/* <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent animate-pulse">
            Professional Experience
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto mb-8 animate-pulse"></div>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Building innovative healthcare solutions with cutting-edge
            technology
          </p>
        </div> */}

        {/* Main Experience Card */}
        {/* <div
          className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 shadow-2xl border border-gray-700 mb-16 transform hover:scale-105 transition-all duration-500 hover:shadow-orange-500/20"
          data-index="0"
          ref={(el) => el && observerRef.current?.observe(el)}
        >
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white transform hover:rotate-1 transition-transform duration-300">
                <FaBuilding className="text-4xl mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold mb-2">
                  {experienceData.company}
                </h3>
                <p className="text-orange-100 mb-2">{experienceData.type}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FaBriefcase className="text-orange-200" />
                    <span className="font-semibold">{experienceData.role}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-orange-200" />
                    <span>{experienceData.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-orange-200" />
                    <span>{experienceData.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <p className="text-gray-300 text-sm mb-4 leading-relaxed ">
                {experienceData.description}
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {experienceData.achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="bg-gray-700 rounded-xl p-6 border border-gray-600 hover:border-orange-500 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div>
                        <h4 className="font-bold text-white mb-2">
                          {achievement.title}
                        </h4>
                        <p className="text-gray-300 text-sm mb-2">
                          {achievement.description}
                        </p>
                        <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold inline-block">
                          {achievement.metric}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div> */}

        {/* Technologies & Skills */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Technical Expertise
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {experienceData.technologies.map((tech, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-orange-500 transition-all duration-300 transform hover:scale-105"
                data-index={`tech-${index}`}
                ref={(el) => el && observerRef.current?.observe(el)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-center">
                  <h4 className="font-bold text-white mb-4">{tech.name}</h4>
                  <div className="w-full bg-gray-700 rounded-full h-3 mb-2 overflow-hidden">
                    <div
                      className={`h-full ${tech.color} rounded-full transition-all duration-1000 ease-out transform origin-left`}
                      style={{
                        width: visibleItems.has(`tech-${index}`)
                          ? `${tech.level}%`
                          : "0%",
                        animation: visibleItems.has(`tech-${index}`)
                          ? "slideIn 1s ease-out"
                          : "none",
                      }}
                    ></div>
                  </div>
                  <span className="text-orange-400 font-bold">
                    {tech.level}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white mb-12 text-center">
            Career Timeline
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-orange-600"></div>

            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                  data-index={`timeline-${index}`}
                  ref={(el) => el && observerRef.current?.observe(el)}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                    }`}
                  >
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-orange-500 transition-all duration-300 transform hover:scale-105">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-2xl">{event.icon}</div>
                        <h4 className="font-bold text-white">{event.title}</h4>
                      </div>
                      <p className="text-gray-300 text-sm text-left">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative z-10 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold border-4 border-gray-900 animate-pulse">
                    {event.year.slice(-2)}
                  </div>

                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Responsibilities */}
        {/* <div className="bg-gray-800 rounded-3xl p-8 border border-gray-700">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Key Responsibilities
          </h3>
          <div className="space-y-4">
            {experienceData.responsibilities.map((responsibility, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-all duration-300 transform hover:translate-x-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <FaChevronRight className="text-orange-500 mt-1 flex-shrink-0" />
                <p className="text-gray-300 leading-relaxed">
                  {responsibility}
                </p>
              </div>
            ))}
          </div>
        </div> */}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
