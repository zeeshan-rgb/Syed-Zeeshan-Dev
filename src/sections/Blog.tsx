"use client";

import { motion } from "framer-motion";
import { blogPosts } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Clock, ArrowUpRight } from "lucide-react";

export function Blog() {
  return (
    <section className="relative py-32">
      <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-blue-600/3 rounded-full blur-[120px]" />

      <div className="section-container">
        <SectionHeading
          title="Blog"
          subtitle="Technical articles and insights on software engineering"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={staggerItem}>
              <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer h-full">
                {/* Cover placeholder */}
                <div className="h-36 bg-gradient-to-br from-violet-600/20 to-purple-600/20 relative overflow-hidden">
                  <div className="absolute inset-0 grid-pattern opacity-30" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="glow">{post.category}</Badge>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-white font-semibold mb-2 group-hover:text-violet-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-white/30">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
