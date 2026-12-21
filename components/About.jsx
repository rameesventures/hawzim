
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plane,
  Ship,
  Truck,
  Globe2,
  FileCheck,
  Handshake,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  PackageCheck,
} from "lucide-react";
import { motion } from "framer-motion";

/* ----------------------------------------
   ANIMATION VARIANTS
----------------------------------------- */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

/* ----------------------------------------
   COMPANY STATS
----------------------------------------- */

const stats = [
  {
    value: "03",
    title: "Freight Modes",
    description: "Air, sea and road freight coordination",
  },
  {
    value: "FCL / LCL",
    title: "Sea Freight Options",
    description: "Options for different cargo volumes",
  },
  {
    value: "UAE",
    title: "Dubai Based",
    description: "Logistics coordination from the UAE",
  },
];

/* ----------------------------------------
   COMPANY VALUES
----------------------------------------- */

const values = [
  {
    icon: Handshake,
    title: "Customer-Focused Coordination",
    description:
      "We focus on understanding each business's cargo requirements and coordinating suitable shipping solutions.",
  },
  {
    icon: FileCheck,
    title: "Clear Shipping Process",
    description:
      "We aim to make shipment requirements, documentation and coordination easier to understand.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Communication",
    description:
      "We value clear communication and a responsible approach throughout the shipment coordination process.",
  },
];

/* ----------------------------------------
   LOGISTICS GALLERY
----------------------------------------- */

const gallery = [
  {
    src: "/about/hawzim1.png",
    alt: "Air freight and aircraft cargo operations",
    
  },
  {
    src: "/about/hawzim2.png",
    alt: "Sea freight container ship at a port",
   
  },
  {
    src: "/about/hawzim3.png",
    alt: "Road freight truck transporting cargo",
   
  },
  {
    src: "/about/hawzim4.png",
    alt: "Cargo handling and warehouse operations",
    
  },
];

/* ----------------------------------------
   ABOUT COMPONENT
----------------------------------------- */

const About = () => {
  return (
    <section className="w-full overflow-hidden bg-white">

      {/* =========================================
          COMPANY INTRODUCTION
      ========================================= */}

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

          {/* =====================================
              LEFT - GLOBAL SHIPPING VISUAL
          ====================================== */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative mx-auto w-full max-w-[560px] py-5"
          >

            {/* Main Image Container */}

            <div className="relative overflow-hidden rounded-[32px] border border-[#E5EAF1] bg-[#F3F6FA] shadow-[0_25px_70px_rgba(23,59,112,0.14)]">

              <div className="relative aspect-[4/5] w-full">

                <Image
                  src="/about/hawzim-about.png"
                  alt="HAWZIM global shipping and logistics"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />

                {/* Image Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-[#102D55]/90 via-[#173B70]/10 to-[#173B70]/15" />

                {/* Top Label */}

                <div className="absolute right-5 top-3 flex items-center gap-2 rounded-full border border-white/30 bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md">

                  <span className="size-2 rounded-full bg-[#D94670]" />

                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#173B70]">
                    Based in Dubai, UAE
                  </span>

                </div>
 
              </div>
            </div>

            {/* Decorative Accent */}

            <div className="absolute -left-4 -top-3 -z-10 size-24 rounded-full bg-[#D94670]/10 blur-2xl" />

          </motion.div>

          {/* =====================================
              RIGHT - COMPANY DETAILS
          ====================================== */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col"
          >

            {/* Section Label */}

            <motion.p
              variants={fadeUp}
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D94670] sm:text-xs"
            >
              About HAWZIM
            </motion.p>

            {/* Company Heading */}

            <motion.h1
              variants={fadeUp}
              className="
                mt-4
                font-heading
                text-3xl
                font-semibold
                leading-tight
                tracking-tight
                text-[#173B70]
                sm:text-4xl
                lg:text-5xl
              "
            >
              Connecting Businesses.
              <span className="block text-[#D94670]">
                Moving Cargo Worldwide.
              </span>
            </motion.h1>

            {/* Company Description */}

            <motion.div
              variants={staggerContainer}
              className="mt-7 space-y-4"
            >

              <motion.p
                variants={fadeUp}
                className="text-sm leading-7 text-slate-500 sm:text-[15px]"
              >
                HAWZIM Shipping & Logistics LLC is a Dubai-based logistics company focused on coordinating freight and shipping requirements for businesses moving cargo across borders.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-sm leading-7 text-slate-500 sm:text-[15px]"
              >
                Our service areas include air freight, sea freight and road freight, along with import and export coordination and customs documentation support.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-sm leading-7 text-slate-500 sm:text-[15px]"
              >
                Whether your shipment requires air cargo, FCL or LCL sea freight, or regional road transport, we work to understand your requirements and coordinate a suitable shipping solution.
              </motion.p>

            </motion.div>

            {/* Company Values */}

            <motion.div
              variants={staggerContainer}
              className="mt-7 space-y-4"
            >

              {values.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className="flex items-start gap-3"
                  >

                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#F2DCE3] bg-[#FFF3F6] text-[#D94670]">
                      <Icon className="size-5" />
                    </div>

                    <div>

                      <h3 className="text-sm font-semibold text-[#173B70]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.description}
                      </p>

                    </div>
                  </motion.div>
                );
              })}

            </motion.div>

            {/* Company Highlight */}

            <motion.div
              variants={fadeUp}
              className="
                mt-7
                rounded-2xl
                border border-[#F2DCE3]
                bg-[#FFF8FA]
                p-5
              "
            >

              <div className="flex items-start gap-3">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FCE7ED] text-[#D94670]">
                  <Sparkles className="size-5" />
                </div>

                <div>

                  <p className="text-sm font-semibold leading-6 text-[#173B70]">
                    Your Cargo, Our Commitment.
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    A coordinated approach to shipping, built around your business requirements.
                  </p>

                </div>
              </div>
            </motion.div>

            {/* Contact CTA */}

            <motion.div variants={fadeUp}>

              <Link
                href="/contact"
                className="
                  mt-8
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-[#D94670]
                  px-6 py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-[0_8px_25px_rgba(217,70,112,0.2)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#C83260]
                "
              >
                Discuss Your Shipment
                <ArrowUpRight className="size-4" />
              </Link>

            </motion.div>

          </motion.div>
        </div>

        {/* =========================================
            COMPANY STATS
        ========================================= */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mt-16
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-3
          "
        >

          {stats.map((stat) => (
            <motion.div
              key={stat.title}
              variants={fadeUp}
              className="
                rounded-xl
                border
                border-[#E5EAF1]
                bg-[#F8FAFD]
                px-5
                py-6
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#F0C5D2]
                hover:bg-white
                hover:shadow-[0_12px_35px_rgba(23,59,112,0.08)]
              "
            >

              <p className="font-heading text-2xl font-bold tracking-tight text-[#173B70] sm:text-3xl">
                {stat.value}
              </p>

              <p className="mt-1 text-sm font-semibold text-[#D94670]">
                {stat.title}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {stat.description}
              </p>

            </motion.div>
          ))}

        </motion.div>

      </div>

      {/* =========================================
          LOGISTICS OPERATIONS GALLERY
      ========================================= */}

      <div className="border-y border-[#E5EAF1] bg-[#F8FAFD]">

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">

          {/* Gallery Heading */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            <motion.p
              variants={fadeUp}
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D94670] sm:text-xs"
            >
              Our Logistics Services
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="
                mt-3
                max-w-4xl
                font-heading
                text-2xl
                font-semibold
                leading-tight
                tracking-tight
                text-[#173B70]
                sm:text-3xl
                lg:text-4xl
              "
            >
              Multiple freight solutions.
              <span className="text-[#D94670]">
                {" "}One coordinated approach.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-2xl text-sm leading-6 text-slate-500"
            >
              Explore the freight modes and cargo coordination services available through HAWZIM Shipping & Logistics.
            </motion.p>

          </motion.div>

          {/* Gallery Images */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4"
          >

            {gallery.map((item) => (
              <motion.div
                key={item.src}
                variants={fadeUp}
                className="
                  group relative
                  aspect-4/5
                  overflow-hidden
                  rounded-2xl
                  bg-slate-200
                "
              >

                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-[#173B70]/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

                {/* Image Title */}

                

              </motion.div>
            ))}

          </motion.div>

        </div>
      </div>

    </section>
  );
};

export default About;
