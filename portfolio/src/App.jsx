import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
} from "react-icons/fa";
import { FaBars, FaTimes } from "react-icons/fa";
import profile from "./assets/profile.jpg";
import { TypeAnimation } from 'react-type-animation'
import Particles from "react-tsparticles";
import AnimatedCursor from "react-animated-cursor";
import { loadFull } from "tsparticles";
import { useState, useEffect } from "react";
export default function Portfolio() {
  
  const [menuOpen, setMenuOpen] = useState(false);
const [activeSection, setActiveSection] = useState("home");

useEffect(() => {

  const handleScroll = () => {

    const sections = [
      "home",
      "about",
      "education",
      "projects",
      "internship",
      "contact",
    ];

    sections.forEach((section) => {

      const element = document.getElementById(section);

      if (element) {

        const rect = element.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(section);
        }
      }
    });
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);

}, []);
  const particlesInit = async (main) => {
  await loadFull(main);
};
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      <AnimatedCursor
  innerSize={10}
  outerSize={35}
  color="59,130,246"
  outerAlpha={0.3}
  innerScale={0.7}
  outerScale={2}
  clickables={[
    'a',
    'button',
    '.link'
  ]}
/>
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">

  <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full animate-pulse"></div>

  <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse"></div>

</div>
      <Particles
  id="tsparticles"
  init={particlesInit}
  options={{
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 60,
    particles: {
      color: {
        value: "#ffffff",
      },
      links: {
        color: "#3b82f6",
        distance: 150,
        enable: true,
        opacity: 0.3,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1,
      },
      number: {
        value: 50,
      },
      opacity: {
        value: 0.3,
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
  }}
  className="absolute inset-0 -z-10"
/>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-lg border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

          <h1 className="text-4xl md:text-3xl font-extrabold tracking-wide bg-gradient-to-r from-blue-300 via-white to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(96,165,250,0.8)] hover:scale-105 transition duration-300">
  Amruth M R
</h1>

          {/* Desktop Menu */}
<ul className="hidden md:flex gap-8 text-gray-300 font-medium">

  <a
  href="#home"
  className={`transition duration-300 ${
    activeSection === "home"
      ? "text-blue-400 font-semibold drop-shadow-[0_0_20px_rgba(96,165,250,1)]"
      : "hover:text-blue-400 font-bold"
  }`}
>
  Home
</a>

  <a
  href="#about"
  className={`transition duration-300 ${
    activeSection === "about"
      ? "text-blue-400 font-semibold drop-shadow-[0_0_20px_rgba(96,165,250,1)]"
      : "hover:text-blue-400 font-bold"
  }`}
>
  About
</a>

  <a href="#education" className={`transition duration-300 ${
  activeSection === "education"
    ? "text-blue-400 font-semibold drop-shadow-[0_0_20px_rgba(96,165,250,1)]"
    : "hover:text-blue-400 font-bold"
}`}>
    Education
  </a>

  <a href="#projects" className={`transition duration-300 ${
  activeSection === "projects"
    ? "text-blue-400 font-semibold drop-shadow-[0_0_20px_rgba(96,165,250,1)]"
    : "hover:text-blue-400 font-bold"
}`}>
    Projects
  </a>

  <a href="#internship" className={`transition duration-300 ${
  activeSection === "internship"
    ? "text-blue-400 font-semibold drop-shadow-[0_0_20px_rgba(96,165,250,1)]"
    : "hover:text-blue-400 font-bold"
}`}>
    Internship
  </a>

  <a href="#contact" className={`transition duration-300 ${
  activeSection === "contact"
    ? "text-blue-400 font-semibold drop-shadow-[0_0_20px_rgba(96,165,250,1)]"
    : "hover:text-blue-400 font-bold"
}`}>
    Contact
  </a>

</ul>

{/* Mobile Menu Button */}
<div
  className="md:hidden text-2xl cursor-pointer"
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? <FaTimes /> : <FaBars />}
</div>

        </div>
      </nav>
      {menuOpen && (
  <div className="md:hidden bg-black/95 backdrop-blur-lg text-center py-6 space-y-6 text-lg border-t border-gray-800">

    <a href="#home" className="block hover:text-blue-400">
      Home
    </a>

    <a href="#about" className="block hover:text-blue-400">
      About
    </a>

    <a href="#education" className="block hover:text-blue-400">
      Education
    </a>

    <a href="#projects" className="block hover:text-blue-400">
      Projects
    </a>

    <a href="#internship" className="block hover:text-blue-400">
      Internship
    </a>

    <a href="#contact" className="block hover:text-blue-400">
      Contact
    </a>

  </div>
)}

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-32 pb-20 bg-gradient-to-br from-black via-blue-950 to-gray-900 animate-gradient"
      >

        <div className="relative mb-10 mt-00">

  <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-30 rounded-full"></div>

  <img
    src={profile}
    alt="profile"
    className="relative w-44 h-44 md:w-56 md:h-56 rounded-full border-4 border-white shadow-[0_0_40px_rgba(59,130,246,0.5)] object-cover object-top hover:scale-105 transition duration-500"
  />

</div>

<h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-white via-blue-400 to-white bg-[length:200%_200%] bg-clip-text text-transparent animate-text">
  Amruth M R
</h1>

        <TypeAnimation
  sequence={[
    'Java Full Stack Developer',
    2000,
    'Web Developer',
    2000,
    'Frontend Developer',
    2000,
    'Java Programmer',
    2000,
  ]}
  wrapper="span"
  speed={50}
  repeat={Infinity}
  className="text-2xl md:text-3xl text-blue-400 font-semibold mb-6"
/>
        <p className="max-w-4xl text-gray-400 text-lg leading-10 px-4">
          Motivated Computer Science Engineering student with strong interest in
          Java Full Stack Web Development and modern web technologies.
          Passionate about building responsive, user-friendly, and attractive
          web applications using Java, HTML, CSS, JavaScript, JDBC,
          Servlets, and MySQL.
        </p>

       <div className="mt-10 flex gap-5 flex-wrap justify-center">

  <a
    href="#projects"
    className="border border-blue-400 text-white-400 px-7 py-3 rounded-2xl hover:bg-blue-400 hover:text-white transition duration-300 shadow-lg shadow-blue-500/20"
  >
    View Projects
  </a>

  <a
    href="/resume.pdf"
    download
    className="border border-blue-400 text-white-400 px-7 py-3 rounded-2xl hover:bg-blue-400 hover:text-white transition duration-300 shadow-lg shadow-blue-500/20"
  >
    Download Resume
  </a>

  <a
    href="#contact"
    className="border border-blue-400 text-white-400 px-7 py-3 rounded-2xl hover:bg-blue-400 hover:text-white transition duration-300 shadow-lg shadow-blue-500/20"
  >
    Contact Me
  </a>

</div>
      </section>

      {/* About Section */}
      <motion.section
  id="about"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
        className="py-24 px-6 md:px-20 bg-gray-950"
      >

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              About Me
            </h2>

            <p className="text-gray-400 leading-8 text-lg">
              I am a Computer Science Engineering student with knowledge of
              Java Full Stack Web Development and frontend technologies.
              I enjoy designing modern, responsive, and interactive websites
              with smooth user experience and clean UI design.
            </p>
          </div>

          {/* Skills */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-8 rounded-3xl border border-gray-800 shadow-2xl hover:scale-105 transition duration-500">

            <h3 className="text-2xl font-semibold mb-6">
              Technical Skills
            </h3>

            <div className="flex flex-wrap gap-3">

              {[
                "Java",
                "HTML",
                "CSS",
                "JavaScript",
                "MySQL",
                "JDBC",
                "Servlets",
                "Git",
                "Power BI",
                "VS Code",
              ].map((skill) => (
                <span
                
                  key={skill}
                  className="relative overflow-hidden bg-black/40 backdrop-blur-xl px-5 py-3 rounded-2xl border border-blue-500/20 text-white hover:text-white hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition duration-500 group animate-float">
                  <span className="relative z-10">
                    {skill}
                  </span>
                </span>
                
              ))}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition duration-500"></div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Education */}
      <section
        id="education"
        className="py-24 px-6 md:px-20 bg-black"
      >

        <div className="max-w-6xl mx-auto">
              
          <h2 className="text-4xl font-bold text-center mb-16">
            Education
          </h2>

          <div className="relative border-l border-blue-500/30 ml-4 space-y-12">

  {/* Education 1 */}
  <div className="relative pl-10">

    <div className="absolute -left-3 top-2 w-6 h-6 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.8)]"></div>

    <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 hover:scale-[1.02] transition duration-500">

      <h3 className="text-2xl font-bold mb-2">
        B.E. Computer Science Engineering
      </h3>

      <p className="text-blue-400 mb-2">
        R L Jalappa Institute of Technology
      </p>

      <p className="text-gray-400">
        CGPA: 8.5 | 2022 - 2026
      </p>

    </div>
  </div>

  {/* Education 2 */}
  <div className="relative pl-10">

    <div className="absolute -left-3 top-2 w-6 h-6 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.8)]"></div>

    <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 hover:scale-[1.02] transition duration-500">

      <h3 className="text-2xl font-bold mb-2">
        Karnataka State Board
      </h3>

      <p className="text-blue-400 mb-2">
        Higher Secondary Education
      </p>

      <p className="text-gray-400">
        Class XII - 76%
        
      </p>
      <p className="text-gray-400">
        Class X - 82.4%
      </p>

    </div>
  </div>

</div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="py-24 px-6 md:px-20 bg-gray-950"
      >

        <h2 className="text-4xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-4 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition duration-500 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition duration-1000"></div>
            <h3 className="text-2xl font-semibold mb-4">
              E-commerce Fashion Store
            </h3>

            <p className="text-gray-400 leading-7">
              Built a responsive E-commerce Fashion Store web application
              using frontend and backend technologies with shopping cart,
              wishlist, and checkout features.
            </p>

          </div>

          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-4 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition duration-500 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition duration-1000"></div>
            <h3 className="text-2xl font-semibold mb-4">
              Virtual Museum Experience
            </h3>

            <p className="text-gray-400 leading-7">
              Developed an interactive virtual museum platform with AI chatbot,
              clickable image navigation, and immersive virtual tour experience.
            </p>

          </div>

        </div>
      </section>

     {/* Internship Section */}
<motion.section
  id="internship"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="py-32 px-6 bg-black"
>

  {/* Section Heading */}
  <h2 className="text-5xl font-bold text-center mb-20">
    Internship Experience
  </h2>

  {/* Internship Card */}
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="relative max-w-5xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-[35px] p-10 overflow-hidden hover:shadow-[0_0_40px_rgba(59,130,246,0.25)] transition duration-500"
  >

    {/* Background Glow */}
    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-cyan-500/5"></div>

    {/* Company Name */}
    <h3 className="text-4xl font-bold mb-4 relative z-10">
      Tap Academy
    </h3>

    {/* Internship Role */}
    <p className="text-blue-400 mb-8 text-xl relative z-10">
      Java Full Stack Web Development Internship
    </p>

    {/* Description */}
    <p className="text-gray-300 text-lg leading-9 max-w-4xl relative z-10">
      Completed Java Full Stack Web Development Internship with practical
      experience in developing responsive web applications using Java,
      HTML, CSS, JavaScript, JDBC, Servlets, and MySQL.
      Worked on both frontend and backend development concepts with
      real-time implementation and project-based learning.
    </p>

    {/* Skills */}
    <div className="flex flex-wrap justify-center gap-4 mt-12 relative z-10">

      {[
        "Java",
        "HTML",
        "CSS",
        "JavaScript",
        "JDBC",
        "Servlets",
        "MySQL",
        
      ].map((tech, index) => (

        <span
          key={index}
          className="bg-black/40 border border-blue-500/20 px-5 py-3 rounded-2xl hover:bg-blue-500 hover:text-white hover:scale-110 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition duration-300"
        >
          {tech}
        </span>

      ))}

    </div>

  </motion.div>

</motion.section>
      {/* Contact */}
      <section
        id="contact"
        className="py-24 px-6 md:px-20 bg-gray-950 text-center"
      >

        <h2 className="text-4xl font-bold mb-10">
          Contact
        </h2>

        <div className="space-y-4 text-gray-400 text-lg">

          <p>Email: amruthmr912@gmail.com</p>

          <p>Phone: +91 9019768585</p>

          <p>Location: Bangalore, Karnataka</p>

        </div>

        <div className="flex justify-center gap-6 mt-10 flex-wrap">

  <a
    href="https://linkedin.com"
    target="_blank"
    className="border border-white p-4 rounded-full text-2xl hover:bg-blue-400 hover:text-black hover:scale-110 transition duration-300 shadow-lg"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://github.com"
    target="_blank"
    className="border border-white p-4 rounded-full text-2xl hover:bg-blue-400 hover:text-black hover:scale-110 transition duration-300"
  >
    <FaGithub />
  </a>

  <a
    href="mailto:amruthmr912@gmail.com"
    className="border border-white p-4 rounded-full text-2xl hover:bg-blue-400 hover:text-black hover:scale-110 transition duration-300"
  >
    <FaEnvelope />
  </a>

  <a
    href="/resume.pdf"
    download
    className="border border-white p-4 rounded-full text-2xl hover:bg-blue-400 hover:text-black hover:scale-110 transition duration-300"
  >
    <FaDownload />
  </a>

</div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 border-t border-gray-800">
        © 2026 Amruth M R | Portfolio Website
      </footer>

    </div>
  )
}
