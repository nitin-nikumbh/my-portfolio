import React, { useState } from 'react';
import {
    MdEmail,
    MdPhone,
    MdLocationOn,
    MdSend,
    MdPerson,
    MdBusiness,
    MdCheckCircle,
    MdWork,
    MdDescription,
    MdSchedule,
    MdPublic,
    MdStar
} from 'react-icons/md';
import {
    FaLinkedin,
    FaGithub,
    FaFileDownload,
    FaBriefcase
} from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        position: '',
        message: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [focusedField, setFocusedField] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  try {
    const response = await fetch('http://localhost:5000/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error('Failed to submit form');
    }

    setIsSubmitted(true);
    setFormData({ name: '', email: '', company: '', position: '', message: '' });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  } catch (error) {
    console.error('Error submitting form:', error);
  } finally {
    setIsLoading(false);
  }
};


    

    const contactInfo = [
        {
            icon: MdEmail,
            title: 'Email',
            value: 'nitinnikumbh7872@gmail.com',
            href: 'mailto:nitinnikumbh7872@gmail.com',
            description: 'Professional inquiries welcome',
            delay: '0ms'
        },
        {
            icon: MdPhone,
            title: 'Phone',
            value: '+91 9145547554',
            href: 'tel:+919145547554',
            description: 'Available 9 AM - 7 PM IST',
            delay: '100ms'
        },
        {
            icon: MdLocationOn,
            title: 'Location',
            value: 'Open to Remote & Hybrid',
            href: '#',
            description: 'Flexible work arrangements',
            delay: '200ms'
        }
    ];

    const professionalLinks = [
        {
            icon: FaLinkedin,
            href: 'https://linkedin.com/in/nitinnikumbh',
            label: 'LinkedIn Profile',
            color: 'hover:text-blue-400',
            delay: '0ms'
        },
        {
            icon: FaGithub,
            href: 'https://github.com/nitin-nikumbh',
            label: 'GitHub Portfolio',
            color: 'hover:text-gray-300',
            delay: '100ms'
        },
        {
            icon: FaFileDownload,
            href: '#resume',
            label: 'Download Resume',
            color: 'hover:text-orange-400',
            delay: '200ms'
        }
    ];

    const highlights = [
        { icon: MdSchedule, text: 'Available Immediately' },
        { icon: MdPublic, text: 'Remote/Hybrid/Onsite' },
        { icon: MdStar, text: 'Full-time Preferred' }
    ];

    return (
        <section id="contact" className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-500/5 to-orange-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-orange-500/30 rounded-full animate-bounce"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${3 + Math.random() * 2}s`
                        }}
                    ></div>
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-20 animate-fade-in-up">
                    <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-orange-500/20 to-orange-600/20 border border-orange-500/30 rounded-full backdrop-blur-sm">
                        <FaBriefcase className="w-5 h-5 text-orange-400 animate-bounce" />
                        <span className="text-orange-300 font-medium">Open to New Opportunities</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        Let's Build Something
                        <span className="block bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent animate-gradient">
                            Amazing Together
                        </span>
                    </h1>

                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12">
                        I'm actively seeking new opportunities where I can contribute my skills and grow with your team.
                        Let's explore how we can create something extraordinary together.
                    </p>

                    {/* Status Highlights */}
                    <div className="flex flex-wrap justify-center gap-6 mb-12">
                        {highlights.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 px-6 py-3 bg-black/50 border border-gray-700/50 rounded-full backdrop-blur-sm transform hover:scale-105 transition-all duration-300 animate-slide-in-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <item.icon className="w-5 h-5 text-orange-400" />
                                <span className="text-gray-200 font-medium">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid lg:grid-cols-5 gap-16 items-start">
                    {/* Contact Information */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="animate-slide-in-left">
                            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                                    <MdPerson className="w-5 h-5 text-white" />
                                </div>
                                Get In Touch
                            </h2>

                            <div className="space-y-6">
                                {contactInfo.map((item, index) => (
                                    <div
                                        key={index}
                                        className="group p-6 bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700/50 rounded-2xl backdrop-blur-sm hover:border-orange-500/50 transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-slide-in-left"
                                        style={{ animationDelay: item.delay }}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="p-4 bg-gradient-to-r from-orange-500/20 to-orange-600/20 rounded-xl group-hover:from-orange-500/30 group-hover:to-orange-600/30 transition-all duration-300">
                                                <item.icon className="w-6 h-6 text-orange-400 group-hover:scale-110 transition-transform duration-300" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-white mb-2 text-lg">{item.title}</h3>
                                                <a
                                                    href={item.href}
                                                    className="text-gray-300 hover:text-orange-400 transition-colors duration-300 font-medium block mb-2 text-lg"
                                                >
                                                    {item.value}
                                                </a>
                                                <p className="text-gray-400 text-sm">{item.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Professional Links */}
                        <div className="space-y-6 animate-slide-in-left" style={{ animationDelay: '300ms' }}>
                            <h3 className="text-xl font-bold text-white">Professional Links</h3>
                            <div className="space-y-4">
                                {professionalLinks.map((link, index) => (
                                    <a
                                        key={index}
                                        href={link.href}
                                        className={`flex items-center gap-4 p-5 bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700/50 rounded-xl ${link.color} transform transition-all duration-300 hover:scale-105 hover:border-orange-500/50 group backdrop-blur-sm animate-slide-in-left`}
                                        style={{ animationDelay: link.delay }}
                                    >
                                        <link.icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                                        <span className="font-medium text-gray-200 group-hover:text-white transition-colors duration-300">{link.label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="space-y-4 animate-slide-in-left" style={{ animationDelay: '400ms' }}>
                            <a
                                href="mailto:nitinnikumbh7872@gmail.com?subject=Job Opportunity Discussion"
                                className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-5 px-8 rounded-xl font-bold hover:from-orange-600 hover:to-orange-700 transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-2xl shadow-orange-500/25 group"
                            >
                                <MdEmail className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                                Send Direct Email
                            </a>
                            <a
                                href="tel:+919145547554"
                                className="flex items-center justify-center gap-3 w-full border-2 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white py-5 px-8 rounded-xl font-bold transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 group"
                            >
                                <MdPhone className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                                Schedule a Call
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-3 animate-slide-in-right">
                        <div className="bg-gradient-to-br from-gray-900/80 to-black/80 border border-gray-700/50 rounded-3xl shadow-2xl p-10 backdrop-blur-sm">
                            <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-4">
                                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                                    <MdSend className="w-5 h-5 text-white" />
                                </div>
                                Reach Out About Opportunities
                            </h2>

                            <p className="text-gray-300 mb-10 text-lg">
                                I'd love to learn more about your company and discuss how I can contribute to your team's success.
                            </p>

                            {isSubmitted ? (
                                <div className="text-center py-16 animate-fade-in">
                                    <div className="w-20 h-20 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                                        <MdCheckCircle className="w-10 h-10 text-green-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-green-400 mb-4">Message Sent Successfully!</h3>
                                    <p className="text-gray-300 mb-6 text-lg">Thank you for your interest. I'll respond within 24 hours.</p>
                                    <div className="text-gray-400">
                                        You can also reach me directly at nitinnikumbh7872@gmail.com
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-8">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-200 mb-3">
                                                Your Name *
                                            </label>
                                            <div className="relative">
                                                <MdPerson className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${focusedField === 'name' ? 'text-orange-400' : 'text-gray-500'}`} />
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    onFocus={() => setFocusedField('name')}
                                                    onBlur={() => setFocusedField('')}
                                                    className="w-full pl-12 pr-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-200 mb-3">
                                                Email Address *
                                            </label>
                                            <div className="relative">
                                                <MdEmail className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${focusedField === 'email' ? 'text-orange-400' : 'text-gray-500'}`} />
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    onFocus={() => setFocusedField('email')}
                                                    onBlur={() => setFocusedField('')}
                                                    className="w-full pl-12 pr-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300"
                                                    placeholder="john@company.com"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-200 mb-3">
                                                Company Name
                                            </label>
                                            <div className="relative">
                                                <MdBusiness className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${focusedField === 'company' ? 'text-orange-400' : 'text-gray-500'}`} />
                                                <input
                                                    type="text"
                                                    name="company"
                                                    value={formData.company}
                                                    onChange={handleInputChange}
                                                    onFocus={() => setFocusedField('company')}
                                                    onBlur={() => setFocusedField('')}
                                                    className="w-full pl-12 pr-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300"
                                                    placeholder="Your Company"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-200 mb-3">
                                                Position/Role
                                            </label>
                                            <div className="relative">
                                                <MdWork className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${focusedField === 'position' ? 'text-orange-400' : 'text-gray-500'}`} />
                                                <input
                                                    type="text"
                                                    name="position"
                                                    value={formData.position}
                                                    onChange={handleInputChange}
                                                    onFocus={() => setFocusedField('position')}
                                                    onBlur={() => setFocusedField('')}
                                                    className="w-full pl-12 pr-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300"
                                                    placeholder="Software Developer"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-200 mb-3">
                                            Message *
                                        </label>
                                        <div className="relative">
                                            <MdDescription className={`absolute left-4 top-6 w-5 h-5 transition-colors duration-300 ${focusedField === 'message' ? 'text-orange-400' : 'text-gray-500'}`} />
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleInputChange}
                                                onFocus={() => setFocusedField('message')}
                                                onBlur={() => setFocusedField('')}
                                                rows="6"
                                                className="w-full pl-12 pr-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 resize-none"
                                                placeholder="Tell me about the role, your company culture, and what you're looking for in a candidate..."
                                            ></textarea>
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleSubmit}
                                        disabled={isLoading}
                                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-5 px-8 rounded-xl font-bold shadow-2xl shadow-orange-500/25 hover:from-orange-600 hover:to-orange-700 transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Sending Message...
                                            </>
                                        ) : (
                                            <>
                                                <MdSend className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                                                Send Message
                                            </>
                                        )}
                                    </button>

                                    <p className="text-sm text-gray-400 text-center">
                                        * Required fields. I'll respond to all serious inquiries within 24 hours.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-20 text-center animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                    <div className="inline-flex items-center gap-8 px-10 py-6 bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700/50 rounded-full shadow-2xl backdrop-blur-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-gray-200 font-medium">Ready to Start</span>
                        </div>
                        <div className="w-px h-6 bg-gray-600"></div>
                        <div className="flex items-center gap-3">
                            <MdLocationOn className="w-5 h-5 text-orange-400" />
                            <span className="text-gray-200 font-medium">Flexible Location</span>
                        </div>
                        <div className="w-px h-6 bg-gray-600"></div>
                        <div className="flex items-center gap-3">
                            <FaBriefcase className="w-5 h-5 text-orange-400" />
                            <span className="text-gray-200 font-medium">Full-time Opportunities</span>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes gradient {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out forwards;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out forwards;
        }
        
        .animate-slide-in-up {
          animation: slide-in-up 0.6s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-gradient {
          animation: gradient 3s ease-in-out infinite;
        }
      `}</style>
        </section>
    );
};

export default Contact;