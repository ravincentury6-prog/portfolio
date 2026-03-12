"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaYoutube,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="bg-[#0b0b12] text-white overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="min-h-screen flex items-center px-6">
        <div className="max-w-6xl mx-auto w-full">

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
          >
            Hi, I'm <span className="glow">Ravin</span>.
            <br />
            A Software Engineer building scalable,
            <span className="text-blue-500"> high-performance </span>
            web and mobile applications.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-gray-400 max-w-2xl"
          >
            I help startups and businesses transform ideas into fast,
            reliable and production-ready digital products.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.4 }}
            className="mt-8 flex gap-6 flex-wrap"
          >
            <a
              href="#projects"
              className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition hover:scale-105 text-sm md:text-base"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition text-sm md:text-base"
            >
              Let’s Work Together
            </a>
          </motion.div>

        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-12 text-center">
          What I Do
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Web Application Development",
              desc: "Modern, scalable applications built with clean architecture and performance-first mindset.",
            },
            {
              title: "Full-Stack Development",
              desc: "Frontend to backend solutions engineered for production and long-term scaling.",
            },
            {
              title: "Mobile App Development",
              desc: "User-friendly mobile applications built for performance and seamless experience.",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="p-8 bg-white/5 rounded-xl border border-white/10 hover:border-blue-500/40 hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-12 text-center">
          Selected Work
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              title: "Ladakh Tourism Platform",
              desc: "Scalable tourism website showcasing Ladakh’s culture, climate, cuisine and homestays with SEO-focused architecture.",
            },
            {
              title: "Ladakh Travel Mobile App",
              desc: "Mobile travel application enabling tourists to explore destinations and accommodations with seamless UX.",
            },
          ].map((project, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="p-8 bg-white/5 rounded-xl border border-white/10 hover:border-blue-500/40 hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm mb-4">
                {project.desc}
              </p>

              <div className="flex gap-4">
                <button className="px-4 py-2 bg-blue-600 rounded-lg text-xs md:text-sm hover:bg-blue-700 transition">
                  Live Demo
                </button>

                <button className="px-4 py-2 border border-white/20 rounded-lg text-xs md:text-sm hover:bg-white/10 transition">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="py-24 text-center border-t border-white/10 px-6"
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-6">
          Let’s Build Something Great Together.
        </h2>

        <p className="text-gray-400 mb-8 text-sm md:text-base">
          Available for freelance projects and collaborations.
        </p>

        <a
          href="mailto:yourmail@example.com"
          className="px-10 py-4 bg-blue-600 rounded-xl hover:bg-blue-700 transition hover:scale-105 text-sm md:text-base"
        >
          Contact Me
        </a>

        {/* ===== SOCIAL MEDIA ADDED HERE ===== */}
        <div className="flex justify-center gap-6 mt-10 text-2xl text-gray-400 flex-wrap">
          <a href="https://github.com/yourusername" target="_blank"><FaGithub /></a>
          <a href="https://linkedin.com/in/yourusername" target="_blank"><FaLinkedin /></a>
          <a href="https://instagram.com/yourusername" target="_blank"><FaInstagram /></a>
          <a href="https://twitter.com/yourusername" target="_blank"><FaTwitter /></a>
          <a href="https://www.facebook.com/share/16HHPPDE2B/" target="_blank"><FaFacebook /></a>
          <a href="https://www.youtube.com/@Mr-coderkaley" target="_blank"><FaYoutube /></a>
          <a href="https://wa.me/+9779806790263" target="_blank"><FaWhatsapp /></a>
          <a href="https://tiktok.com/@yourusername" target="_blank"><FaTiktok /></a>
        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-6 text-center text-gray-500 border-t border-white/10 text-sm">
        © {new Date().getFullYear()} Ravin. All rights reserved.
      </footer>

    </main>
  );
}