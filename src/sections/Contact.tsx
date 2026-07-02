"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  Mail,
  Phone,
  Download,
  Send,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const contactLinks = [
    {
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: <Mail className="w-5 h-5" />,
    },
    {
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      icon: <Phone className="w-5 h-5" />,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: personalInfo.linkedin,
      icon: <FaLinkedin className="w-5 h-5" />,
    },
    {
      label: "GitHub",
      value: "github.com/zeeshan-rgb",
      href: personalInfo.github,
      icon: <FaGithub className="w-5 h-5" />,
    },
  ];

  return (
    <section id="contact" className="relative py-32">
      {/* Background accents */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-violet-600/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-[120px]" />

      <div className="section-container">
        <SectionHeading
          title="Contact"
          subtitle="Let's build something exceptional together"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={staggerItem}>
              <h3 className="text-2xl font-display font-bold text-white mb-4">
                Get in Touch
              </h3>
              <p className="text-white/40 mb-8 leading-relaxed">
                I&apos;m always open to discussing new opportunities, enterprise
                projects, and innovative ideas. Feel free to reach out!
              </p>
            </motion.div>

            <div className="space-y-4 mb-8">
              {contactLinks.map((link) => (
                <motion.a
                  key={link.label}
                  variants={staggerItem}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass-card rounded-xl group hover:border-violet-500/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/20 transition-colors">
                    {link.icon}
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider">
                      {link.label}
                    </p>
                    <p className="text-white/70 text-sm group-hover:text-white transition-colors">
                      {link.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Resume Download */}
            <motion.div variants={staggerItem}>
              <MagneticButton variant="secondary" href={personalInfo.resumeUrl}>
                <Download className="w-4 h-4" />
                Download Resume
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-white/40 text-xs uppercase tracking-wider mb-2 block">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-white/3 border border-white/5 rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/30 focus:bg-white/5 transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="text-white/40 text-xs uppercase tracking-wider mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-white/3 border border-white/5 rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/30 focus:bg-white/5 transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="text-white/40 text-xs uppercase tracking-wider mb-2 block">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-white/3 border border-white/5 rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/30 focus:bg-white/5 transition-all duration-300"
                    placeholder="Project inquiry"
                  />
                </div>

                <div>
                  <label className="text-white/40 text-xs uppercase tracking-wider mb-2 block">
                    Message
                  </label>
                  <textarea
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-white/3 border border-white/5 rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/30 focus:bg-white/5 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium rounded-xl hover:from-violet-500 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-violet-500/25 cursor-pointer"
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
