import React from 'react';
import { FaBriefcase, FaEnvelope, FaProjectDiagram, FaUser } from 'react-icons/fa';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-gradient-to-r from-black via-gray-900 to-orange-900 bg-opacity-90 shadow-lg border-b border-orange-500/20">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-extrabold text-orange-400 tracking-wide drop-shadow-lg">
                    Nitin Nikumbh
                </h1>
                <ul className="hidden md:flex space-x-6 text-white font-medium">
                    <li className="transition-all duration-300 transform hover:scale-110 hover:text-orange-400 hover:drop-shadow-md">
                        <a href="#about" className="flex items-center gap-2 p-2 rounded-lg hover:bg-orange-500/10">
                            <FaUser className="text-orange-400" /> About
                        </a>
                    </li>
                    {/* <li className="transition-all duration-300 transform hover:scale-110 hover:text-orange-400 hover:drop-shadow-md">
                        <a href="#skills" className="flex items-center gap-2 p-2 rounded-lg hover:bg-orange-500/10">
                            <FaCode className="text-orange-400" /> Skills
                        </a>
                    </li> */}
                    <li className="transition-all duration-300 transform hover:scale-110 hover:text-orange-400 hover:drop-shadow-md">
                        <a href="#projects" className="flex items-center gap-2 p-2 rounded-lg hover:bg-orange-500/10">
                            <FaProjectDiagram className="text-orange-400" /> Projects
                        </a>
                    </li>
                    <li className="transition-all duration-300 transform hover:scale-110 hover:text-orange-400 hover:drop-shadow-md">
                        <a href="#experience" className="flex items-center gap-2 p-2 rounded-lg hover:bg-orange-500/10">
                            <FaBriefcase className="text-orange-400" /> Experience
                        </a>
                    </li>
                    <li className="transition-all duration-300 transform hover:scale-110 hover:text-orange-400 hover:drop-shadow-md">
                        <a href="#contact" className="flex items-center gap-2 p-2 rounded-lg hover:bg-orange-500/10">
                            <FaEnvelope className="text-orange-400" /> Contact
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;