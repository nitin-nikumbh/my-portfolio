import React from 'react';
import { FaBriefcase, FaGraduationCap, FaHeart, FaLaptopCode, FaRocket } from 'react-icons/fa';

const About = () => {


  const highlights = [
    {
      icon: <FaBriefcase className="text-3xl text-orange-500" />,
      title: "4 Years Experience",
      description: "Working in product-based companies building scalable applications"
    },
    {
      icon: <FaLaptopCode className="text-3xl text-orange-500" />,
      title: "Healthcare Domain",
      description: "Specialized in hospital management systems and healthcare solutions"
    },
    {
      icon: <FaRocket className="text-3xl text-orange-500" />,
      title: "Modern Tech Stack",
      description: "React, Redux, MUI, Tailwind CSS, and cutting-edge technologies"
    },
    {
      icon: <FaHeart className="text-3xl text-orange-500" />,
      title: "Passionate Developer",
      description: "Committed to writing clean, efficient, and maintainable code"
    }
  ];

  return (
    <section id="about" className="py-10 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-black rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-black via-gray-800 to-orange-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed whitespace-nowrap">
            Passionate React developer crafting innovative solutions in the healthcare technology space
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Side - Main Content */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-3">
                <FaGraduationCap className="text-orange-500" />
                My Journey
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                I'm a passionate React developer currently working in a product-based company, where I specialize in building scalable frontend applications for hospital management systems. My expertise lies in creating intuitive, efficient, and user-friendly interfaces that help healthcare professionals deliver better patient care.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                With over 4 years of hands-on experience, I've mastered the art of transforming complex healthcare workflows into seamless digital experiences. I'm constantly learning and adapting to new technologies to stay at the forefront of modern web development.
              </p>
              <p className="text-gray-700 leading-relaxed">
                When I'm not coding, I enjoy exploring new frameworks, contributing to open-source projects, and sharing knowledge with the developer community.
              </p>
            </div>

            {/* Tech Stack */}
            {/* <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <FaCode className="text-orange-500" />
                Technical Expertise
              </h3>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="text-orange-500 text-xl">{skill.icon}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-800">{skill.name}</span>
                        <span className="text-orange-600 font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div> */}
          </div>

          {/* Right Side - Highlights */}
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:border-orange-200 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center">
                    {highlight.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{highlight.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="bg-gradient-to-r from-black via-gray-900 to-orange-900 rounded-3xl p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-400">4</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-400">5+</div>
              <div className="text-gray-300">Projects Completed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-400">Healthcare</div>
              <div className="text-gray-300">Domain Expertise</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-400">React</div>
              <div className="text-gray-300">Specialization</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;