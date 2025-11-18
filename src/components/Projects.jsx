import React, { useState } from 'react';
import {
    FaChevronRight,
    FaClipboardList,
    FaCreditCard,
    FaFlask,
    FaHeartbeat,
    FaHospital,
    FaPills,
    FaPlay,
    FaUserMd
} from 'react-icons/fa';

const Projects = () => {
    const [activeTab, setActiveTab] = useState('experience');

    const experience = {
        company: "DocitHealth",
        role: "React JS Developer",
        duration: "4 Years",
        type: "Product-Based Company - Hospital Management System",
        responsibilities: [
            "Built responsive and scalable UI for multiple hospital modules like  IPD, Pharmacy, Nursing, etc.",
            "Developed and maintained reusable component libraries using MUI and Tailwind CSS",
            "Integrated ICU monitor data using HL7 protocol and displayed real-time graphs using HTML Canvas",
            "Created custom graphs to represent ICU monitor charts fetching HL7 live data from backend (Spring Boot)",
            "Developed system to show multiple monitors' live data on a single screen",
            "Integrated complex forms using React Hook Form with validation, conditionals, dynamic fields, and field arrays",
            "Built dropdowns and multiselects using React Select",
            "Implemented performance optimization techniques using memoization (React.memo, useMemo, useCallback)",
            "Applied code splitting and lazy loading to improve performance",
            "Designed reusable components for charts, reports, modals, and input validation"
        ]
    };

    const projects = [
        {
            id: 1,
            title: "ICU Monitor Graph Display",
            category: "Real-time Data Visualization",
            icon: <FaHeartbeat className="text-3xl text-orange-500" />,
            description: "Advanced real-time monitoring system for ICU patient vital signs with live data visualization.",
            features: [
                "Designed and implemented live ICU monitor graph component using Canvas API",
                "Fetched real-time data via HL7 protocol and displayed trends, vital signs",
                "Supported rendering multiple monitors on a single dashboard",
                "Real-time data processing and visualization"
            ],
            technologies: ["React.js", "Canvas API", "HL7 Protocol", "Spring Boot", "WebSocket"],
            highlights: ["Real-time Data", "Canvas Graphics", "Multi-Monitor Support"]
        },
        {
            id: 2,
            title: "Reusable Components",
            category: "Dynamic Form Builder",
            icon: <FaClipboardList className="text-3xl text-orange-500" />,
            description: "Comprehensive form builder system supporting multiple languages and complex validation logic.",
            features: [
                "Developed dynamic form builder using React Hook Form",
                "Handling multiple languages and field types",
                "Enabled conditional fields, validation, file uploads",
                "Dynamic repeatable sections with advanced controls"
            ],
            technologies: ["React Hook Form", "Multi-language Support", "File Upload", "Validation"],
            highlights: ["Dynamic Fields", "Advanced Validation"]
        },
        {
            id: 3,
            title: "Nurse Course Module",
            category: "Educational Platform",
            icon: <FaPlay className="text-3xl text-orange-500" />,
            description: "Interactive course management system for nursing education with video streaming capabilities.",
            features: [
                "Created course video uploader and preview component per language",
                "Supported English and Hindi language options",
                "Used YouTube embed and file upload preview features",
                "Implemented validation and progress tracking"
            ],
            technologies: ["React.js", "YouTube API", "File Upload", "Multi-language", "Progress Tracking"],
            highlights: ["Video Streaming", "Multi-language", "Progress Tracking"]
        }
    ];

    const hospitalModules = [
        // { name: "OPD Management", icon: <FaUserMd />, color: "text-blue-500" },
        { name: "IPD Management", icon: <FaHospital />, color: "text-green-500" },
        // { name: "Billing System", icon: <FaCreditCard />, color: "text-purple-500" },
        // { name: "Laboratory", icon: <FaFlask />, color: "text-red-500" },
        { name: "Pharmacy", icon: <FaPills />, color: "text-yellow-500" },
        { name: "Nursing", icon: <FaUserMd />, color: "text-pink-500" }
    ];

    return (
        <section id="projects" className="py-5 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 right-20 w-80 h-80 bg-orange-500 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-black rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-black via-gray-800 to-orange-600 bg-clip-text text-transparent">
                        Professional Experience & Projects
                    </h2>
                    <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto mb-8"></div>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        Delivering innovative healthcare solutions through cutting-edge React development
                    </p>
                </div>

                {/* Tab Navigation */}
                <div className="flex justify-center mb-12">
                    <div className="bg-white rounded-full p-2 shadow-lg border border-gray-200">
                        <button
                            onClick={() => setActiveTab('experience')}
                            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === 'experience'
                                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg'
                                : 'text-gray-600 hover:text-orange-500'
                                }`}
                        >
                            Professional Experience
                        </button>
                        <button
                            onClick={() => setActiveTab('projects')}
                            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === 'projects'
                                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg'
                                : 'text-gray-600 hover:text-orange-500'
                                }`}
                        >
                            Key Projects
                        </button>
                    </div>
                </div>

                {activeTab === 'experience' && (
                    <div className="space-y-12">
                        {/* Company Overview */}
                        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                            <div className="flex flex-col lg:flex-row gap-8 items-start">
                                <div className="lg:w-1/3">
                                    <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
                                        <FaHospital className="text-4xl mb-4" />
                                        <h3 className="text-2xl font-bold mb-2">{experience.company}</h3>
                                        <p className="text-orange-100 mb-4">{experience.type}</p>
                                        <div className="bg-white bg-opacity-20 rounded-lg p-3">
                                            <p className="font-semibold">{experience.role}</p>
                                            <p className="text-orange-100">{experience.duration}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:w-2/3">
                                    <h4 className="text-2xl font-bold text-gray-800 mb-6">Key Responsibilities & Achievements</h4>
                                    <div className="space-y-4">
                                        {experience.responsibilities.map((responsibility, index) => (
                                            <div key={index} className="flex items-start gap-3">
                                                <FaChevronRight className="text-orange-500 mt-1 flex-shrink-0" />
                                                <p className="text-gray-700 leading-relaxed">{responsibility}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Hospital Modules */}
                        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                            <h4 className="text-2xl font-bold text-gray-800 mb-8 text-center">Hospital Management Modules</h4>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {hospitalModules.map((module, index) => (
                                    <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:bg-white border hover:border-orange-200">
                                        <div className={`text-3xl mb-3 ${module.color}`}>{module.icon}</div>
                                        <h5 className="font-semibold text-gray-800">{module.name}</h5>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'projects' && (
                    <div className="grid lg:grid-cols-1 gap-8">
                        {projects.map((project, index) => (
                            <div key={project.id} className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300">
                                <div className="p-8">
                                    <div className="flex flex-col lg:flex-row gap-8">
                                        {/* Project Icon & Info */}
                                        <div className="lg:w-1/4">
                                            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 text-center">
                                                {project.icon}
                                                <h4 className="text-xl font-bold text-gray-800 mt-4 mb-2">{project.title}</h4>
                                                <p className="text-orange-600 font-semibold text-sm">{project.category}</p>
                                            </div>
                                        </div>

                                        {/* Project Details */}
                                        <div className="lg:w-3/4">
                                            <p className="text-gray-600 text-lg mb-6 leading-relaxed">{project.description}</p>

                                            {/* Features */}
                                            <div className="mb-6">
                                                <h5 className="font-bold text-gray-800 mb-4">Key Features:</h5>
                                                <div className="grid md:grid-cols-2 gap-3">
                                                    {project.features.map((feature, idx) => (
                                                        <div key={idx} className="flex items-start gap-2">
                                                            <FaChevronRight className="text-orange-500 mt-1 text-sm flex-shrink-0" />
                                                            <span className="text-gray-700 text-sm">{feature}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Technologies & Highlights */}
                                            <div className="flex flex-wrap gap-4 items-center">
                                                <div className="flex flex-wrap gap-2">
                                                    {project.technologies.map((tech, idx) => (
                                                        <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {project.highlights.map((highlight, idx) => (
                                                        <span key={idx} className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                                            {highlight}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <div className="bg-gradient-to-r from-black via-gray-900 to-orange-900 rounded-3xl p-12 text-white">
                        <h3 className="text-3xl font-bold mb-4">Ready to Build Something Amazing?</h3>
                        <p className="text-gray-300 mb-8 text-lg">Let's discuss how I can contribute to your next healthcare technology project.</p>
                        <a
                            href="#contact"
                            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
                        >
                            Get In Touch <FaChevronRight />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;