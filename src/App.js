import React from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Dashboard from "./components/Dashboard";

const App = () => {
  return (
    <div className="font-sans">
      {/* <Dashboard/> */}
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
      {/* <Skills /> */}
      {/*  
      <Resume />
 */}
    </div>
  );
};

export default App;
