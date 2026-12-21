"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download, FileText, Eye } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import NeonButton from "@/components/ui/NeonButton";
import GlassCard from "@/components/ui/GlassCard";
import { personalInfo } from "@/data/personal";
import { fadeInUp } from "@/styles/animations";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function ResumeSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="resume" className="py-20 md:py-32 relative">
      <div className="section-container">
        <SectionHeader
          title="Resume"
          subtitle="Download my resume for a complete overview of my qualifications"
        />

        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-2xl mx-auto"
        >
          <GlassCard padding="lg" glow="cyan">
            <div className="text-center">
              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center mx-auto mb-6">
                <FileText size={32} className="text-neon-cyan" />
              </div>

              <h3 className="text-xl font-bold font-mono text-text-primary mb-2">
                {personalInfo.name}
              </h3>
              <p className="text-text-secondary text-sm font-sans mb-6">
                {personalInfo.title}
              </p>

              {/* Resume Preview: a real first page, because phones do not render embedded PDFs */}
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg overflow-hidden border border-white/10 mb-6 bg-white group relative"
                aria-label="Open the resume PDF"
              >
                <Image
                  src="/resume/resume-preview.png"
                  alt="First page of Harish Shankar Thorath's resume"
                  width={1000}
                  height={1294}
                  className="w-full h-auto"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 py-2 text-xs font-mono text-neon-green bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye size={14} />
                  Open full resume
                </span>
              </a>

              {/* Download buttons */}
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <NeonButton
                  href={personalInfo.resumeUrl}
                  variant="primary"
                  size="lg"
                  icon={<Download size={18} />}
                  download
                >
                  Download Resume
                </NeonButton>
                <NeonButton
                  href={personalInfo.resumeUrl}
                  variant="outline"
                  size="lg"
                  icon={<Eye size={18} />}
                  target="_blank"
                >
                  View Online
                </NeonButton>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
