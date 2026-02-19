"use client";

import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

export function Footer() {
  return (
    <footer className="py-32 bg-white">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white/70 backdrop-blur-xl shadow-2xl border border-purple-300 p-6 md:p-10">
        
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-2 text-purple-700">
            <span className="font-semibold text-lg">
              LizaSoka – Have a good one 💜
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 text-purple-600">
            <a
              href="https://www.instagram.com/liza.soka/"
              className="hover:text-purple-800 transition"
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/lisa-sophie-kaisik-9b4873293/"
              className="hover:text-purple-800 transition"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://github.com/lizasowie"
              className="hover:text-purple-800 transition"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="mailto:lizasoka.office@gmail.com"
              className="hover:text-purple-800 transition"
              aria-label="Email"
            >
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>

        <hr className="border-purple-200 my-8" />

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 text-sm text-gray-700">
          
          {/* Navigation */}
          <div>
            <p className="font-semibold text-purple-700 mb-4">Navigation</p>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-purple-600">Home</a></li>
            </ul>
          </div>

          {/* Projects */}
          <div>
            <p className="font-semibold text-purple-700 mb-4">Projects</p>
            follows...
          </div>

          {/* Substack */}
          <div>
            <p className="font-semibold text-purple-700 mb-4">
              Substack
            </p>
            <a href="https://substack.com/@lizasoka"> LizaSoka </a>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center text-xs text-gray-500 mt-10">
          © {new Date().getFullYear()} LizaSoka. Built with 💜 using Next.js & Tailwind.
        </div>
      </div>
    </footer>
  );
}
