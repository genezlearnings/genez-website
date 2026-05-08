"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Reveal } from "@/components/ui";

const ACCREDITATION_LOGOS = [
  {
    src: "/accreditations/startuptn.png",
    alt: "StartupTN",
    label: "Tamil Nadu Govt Initiative",
  },
  {
    src: "/accreditations/dpiit.png",
    alt: "DPIIT",
    label: "Govt. of India Recognized",
  },
  {
    src: "/accreditations/iso-logo-web.png",
    alt: "ISO 9001",
    label: "Quality Certified",
  },
  {
    src: "/accreditations/msme-logo-web.png",
    alt: "MSME",
    label: "Registered Enterprise",
  },
  {
    src: "/accreditations/reva-logo.png",
    alt: "REVA University",
    label: "Academic Partner",
  },
] as const;

const STATS = [
  { number: "25+", label: "Students Trained" },
  { number: "Govt Recognized", label: "Startup" },
  { number: "Industry-Aligned", label: "Programs" },
] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function Accreditations() {
  return (
    <section
      id="accreditations"
      className="scroll-mt-20 bg-gradient-to-br from-[#faf9fc] via-white to-[#f8f7ff] py-[60px] md:py-[80px] lg:py-[100px]"
      aria-labelledby="accreditations-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <Reveal>
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-flex"
            >
              <span className="inline-flex rounded-full bg-gradient-to-r from-[rgba(74, 15, 94, 0.08)] to-[rgba(74, 15, 94, 0.12)] px-4 py-1.5 text-xs font-semibold text-[var(--primary)] shadow-sm">
                Government Recognized Startup
              </span>
            </motion.div>
            
            <motion.h2
              id="accreditations-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-display mx-auto mb-4 mt-4 max-w-[800px] text-balance text-[28px] font-semibold leading-[1.3] tracking-[-0.3px] text-[#111827] sm:text-[36px] md:text-[42px]"
            >
              Trusted & Recognized Across India
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mx-auto max-w-[600px] text-[16px] leading-[1.6] text-[#6b7280] sm:text-[18px]"
            >
              Accredited by government bodies and academic institutions
            </motion.p>
          </div>
        </Reveal>

        {/* Logo Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 lg:gap-8"
        >
          {ACCREDITATION_LOGOS.map((logo, index) => (
            <motion.div
              key={logo.alt}
              variants={itemVariants}
              transition={{ duration: 0.2 }}
              className="group relative overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-4 sm:p-6 shadow-sm transition-all duration-300"
              title="Click to verify accreditation"
            >
              <div className="relative h-16 sm:h-20 w-full transition-all duration-300">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100px, 120px"
                />
              </div>
              <p className="mt-3 text-center text-[12px] font-medium text-[#6b7280] transition-colors duration-300 sm:text-[13px]">
                {logo.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

