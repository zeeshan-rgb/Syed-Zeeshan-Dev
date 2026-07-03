"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { personalInfo, socialLinks } from "@/data/personal";
import { navItems } from "@/data/personal";
import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { ArrowUp, Heart } from "lucide-react";

const socialIcons: Record<string, React.ReactNode> = {
  FaGithub: <FaGithub />,
  FaLinkedinIn: <FaLinkedinIn />,
  HiOutlineMail: <HiOutlineMail />,
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5">
      {/* Gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold gradient-text mb-4">
              {personalInfo.firstName}
              <span className="text-white/30"> {personalInfo.lastName}</span>
            </h3>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              {personalInfo.headline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white/70 font-semibold mb-4 text-sm uppercase tracking-wider">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white/40 hover:text-white text-sm transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white/70 font-semibold mb-4 text-sm uppercase tracking-wider">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/50 hover:text-white hover:border-violet-500/30 transition-colors duration-300"
                >
                  <span className="text-lg">{socialIcons[link.icon]}</span>
                </motion.a>
              ))}
            </div>
            <p className="text-white/30 text-sm mt-4">
              {personalInfo.email}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm flex items-center gap-1">
            © {new Date().getFullYear()} {personalInfo.name}. Crafted with{" "}
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> and code.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-white/30 hover:text-white text-sm transition-colors duration-300 cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
