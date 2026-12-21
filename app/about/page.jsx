"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Target,
  Eye,
  Globe2,
  Package,
  Plane,
  Ship,
  Truck,
  FileCheck,
  MapPin,
  Phone,
  Mail,
  Compass,
  Boxes,
  Handshake,
  MessageCircle,
} from "lucide-react";

// ======================================================
// CONFIGURATION
// ======================================================

const WA = "https://wa.me/971545482834";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8 },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8 },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// ======================================================
// COMPANY VALUES
// ======================================================

const companyValues = [
  {
    icon: Handshake,
    title: "Customer-Focused Support",
    description:
      "We value every business relationship and aim to understand each customer's cargo requirements before discussing suitable logistics solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Communication",
    description:
      "We believe in straightforward communication, clear coordination and keeping customers informed throughout the shipping process.",
  },
  {
    icon: Compass,
    title: "Flexible Coordination",
    description:
      "Every shipment has different requirements. We work to coordinate suitable freight options based on cargo, destination and shipping needs.",
  },
  {
    icon: Globe2,
    title: "Global Connectivity",
    description:
      "We support international cargo movement through air, sea and road freight coordination from Dubai, UAE.",
  },
];

// ======================================================
// FREIGHT SERVICES
// ======================================================

const services = [
  {
    number: "01",
    icon: Plane,
    title: "Air Freight",
    description:
      "Air freight coordination from Dubai for businesses looking for time-sensitive international cargo transportation.",
  },
  {
    number: "02",
    icon: Ship,
    title: "Sea Freight",
    description:
      "FCL and LCL ocean freight coordination for businesses moving commercial cargo across international routes.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Road Freight",
    description:
      "Road transportation coordination for local UAE, GCC and regional cargo movements, subject to route availability.",
  },
  {
    number: "04",
    icon: FileCheck,
    title: "Customs Support",
    description:
      "Documentation coordination and customs clearance support for import and export shipments.",
  },
];

// ======================================================
// REUSABLE SECTION LABEL
// ======================================================

function SectionLabel({ children, light = false }) {
  return (
    <span
      className={`text-xs font-bold uppercase tracking-[0.2em] ${
        light ? "text-[#D94670]" : "text-[#D94670]"
      }`}
    >
      {children}
    </span>
  );
}

// ======================================================
// PAGE
// ======================================================

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#F8FAFD] text-[#173B70]">

      {/* ==================================================
          HERO SECTION
      ================================================== */}

      <section className="relative isolate flex min-h-[580px] items-center justify-center overflow-hidden bg-[#F8F9FC] py-24 sm:py-28 lg:py-32">

        {/* GRID BACKGROUND */}

        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(23,59,112,0.055) 1px, transparent 1px),
              linear-gradient(90deg, rgba(23,59,112,0.055) 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px",
          }}
        />

        {/* SOFT LIGHT EFFECTS */}

        <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-[#D94670]/[0.045] blur-[110px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#173B70]/[0.045] blur-[110px]" />

        {/* CONTENT */}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative mx-auto w-full max-w-5xl px-5 text-center sm:px-8"
        >

          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#D94670]/20 bg-[#D94670]/[0.045] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D94670]"
          >
            <Globe2 size={13} />
            About HAWZIM
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#173B70] sm:text-5xl md:text-6xl lg:text-[64px]"
          >
            Moving Cargo.

            <span className="mt-1 block bg-gradient-to-r from-[#D94670] via-[#B8325A] to-[#173B70] bg-clip-text text-transparent">
              Connecting Markets.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base"
          >
            Welcome to HAWZIM Shipping & Logistics LLC.
            Based in Dubai, UAE, we support businesses with
            freight forwarding, shipping coordination and
            logistics solutions for their import and export needs.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#D94670] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#D94670]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B8325A] hover:shadow-lg"
            >
              Get a Free Quote
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <a
              href="#our-story"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173B70]/20 bg-white/60 px-6 py-3.5 text-sm font-bold text-[#173B70] transition-all duration-300 hover:-translate-y-1 hover:border-[#D94670] hover:bg-[#D94670] hover:text-white"
            >
              Discover Our Story
              <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center justify-center gap-2 text-xs font-medium text-slate-500"
          >
            <span className="h-2 w-2 rounded-full bg-[#D94670]" />
            Based in Dubai, United Arab Emirates
          </motion.div>

        </motion.div>
      </section>

      {/* ==================================================
          ABOUT OUR COMPANY
      ================================================== */}

      <section id="our-story" className="relative py-20 sm:py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

          {/* COMPANY IMAGE */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-[540px]">

              <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[40px] border-l-2 border-t-2 border-[#D94670]" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[#EAF0F8]">
                <Image
                  src="/about/hawzim-about.png"
                  alt="HAWZIM shipping and logistics operations"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 540px"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-12 -right-3 max-w-60 rounded-2xl border border-[#E1E9F3] bg-white p-5 shadow-xl sm:-right-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FCEAF0] text-[#D94670]">
                    <Package size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#173B70]">
                      Your Cargo
                    </p>
                    <p className="mt-1 text-xs text-[#718198]">
                      Our Commitment
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-bl-[40px] border-b-2 border-l-2 border-[#D94670]" />
            </div>
          </motion.div>

          {/* ABOUT CONTENT */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#173B70]/10 bg-[#EAF0F8] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#173B70]">
              <Boxes size={14} />
              Who We Are
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#173B70] sm:text-4xl lg:text-5xl">
              Your Logistics Partner.
              <span className="mt-1 block bg-gradient-to-r from-[#D94670] to-[#173B70] bg-clip-text text-transparent">
                Beyond Boundaries.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#65758B] sm:text-base">
              HAWZIM Shipping & Logistics LLC is a Dubai-based
              freight forwarding and logistics company supporting
              businesses with their cargo movement requirements.
              We focus on understanding each shipment's needs
              and coordinating suitable transportation options.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#65758B] sm:text-base">
              From air freight and sea freight to road transportation,
              import and export coordination, and customs documentation
              support, our approach is built around clear communication,
              practical planning and customer-focused service.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Air, sea and road freight coordination",
                "Import and export logistics support",
                "Customs documentation coordination",
                "Customer-focused shipment communication",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#D94670]"
                  />
                  <p className="text-sm font-medium text-[#173B70]">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          MISSION & VISION
      ================================================== */}

      <section className="relative overflow-hidden bg-[#102B50] py-20 sm:py-24">

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <SectionLabel light>What Guides Us</SectionLabel>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Our Mission & Vision
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
              The principles that guide the way we approach
              shipping and logistics coordination.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-6 md:grid-cols-2"
          >

            <motion.div
              variants={fadeUp}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#D94670]/50 sm:p-10"
            >
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D94670]/15 text-[#D94670]">
                <Target size={28} />
              </div>

              <h3 className="text-2xl font-bold text-white">
                Our Mission
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/65 sm:text-base">
                To support businesses with practical freight
                forwarding and logistics coordination, while
                prioritising clear communication, thoughtful
                planning and customer-focused service throughout
                the shipment journey.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#D94670]/50 sm:p-10"
            >
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D94670]/15 text-[#D94670]">
                <Eye size={28} />
              </div>

              <h3 className="text-2xl font-bold text-white">
                Our Vision
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/65 sm:text-base">
                To build lasting business relationships by
                becoming a dependable logistics coordination
                partner, helping businesses connect with
                markets through suitable freight solutions
                and responsive support.
              </p>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ==================================================
          OUR VALUES
      ================================================== */}

      <section className="relative overflow-hidden bg-[#EEF3FA] py-20 sm:py-24">

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(23,59,112,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(23,59,112,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "42px 42px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <SectionLabel>What Matters To Us</SectionLabel>

            <h2 className="mt-4 text-3xl font-bold text-[#173B70] sm:text-4xl">
              The Values Behind Our Service
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#65758B] sm:text-base">
              Every shipment requirement is approached with
              the values that shape our customer relationships.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {companyValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  variants={fadeUp}
                  className="group rounded-3xl border border-[#DFE7F1] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#D94670]/40 hover:shadow-[0_20px_45px_rgba(23,59,112,0.10)]"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCEAF0] text-[#D94670] transition-all duration-300 group-hover:bg-[#173B70] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D94670]">
                    VALUE 0{index + 1}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-[#173B70]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#65758B]">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          OUR FREIGHT SERVICES
      ================================================== */}

      <section className="relative py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-2xl">
              <SectionLabel>What We Offer</SectionLabel>

              <h2 className="mt-4 text-3xl font-bold text-[#173B70] sm:text-4xl">
                Freight Solutions For Your Business.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#65758B] sm:text-base">
                Explore our freight forwarding and logistics
                coordination services for your cargo requirements.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#D94670] transition-colors hover:text-[#173B70]"
            >
              Explore All Services
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  variants={fadeUp}
                  className="group rounded-3xl border border-[#DFE7F1] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#D94670]/40 hover:shadow-[0_20px_50px_rgba(23,59,112,0.10)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#D94670]">
                      {service.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCEAF0] text-[#D94670] transition-all duration-300 group-hover:bg-[#173B70] group-hover:text-white">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h3 className="mt-8 text-lg font-bold text-[#173B70]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#65758B]">
                    {service.description}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#D94670] transition-all group-hover:gap-3"
                  >
                    Enquire Now
                    <ArrowRight size={14} />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          LOGISTICS GALLERY
      ================================================== */}

      <section className="relative overflow-hidden bg-[#102B50] py-20 sm:py-24">

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 text-center"
          >
            <SectionLabel>Our Logistics World</SectionLabel>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Connecting Cargo. Moving Business.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              Explore the different modes of transportation
              and logistics activities that support cargo movement.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {[
              {
                src: "/hero/air-freight.jpg",
                title: "Air Freight",
              },
              {
                src: "/hero/sea-freight.jpg",
                title: "Sea Freight",
              },
              {
                src: "/hero/road-freight.jpg",
                title: "Road Freight",
              },
              {
                src: "/hero/import-export.jpg",
                title: "Import & Export",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/10"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/90 via-transparent to-transparent opacity-90" />

                <div className="absolute bottom-0 left-0 p-4 sm:p-5">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          LOCATION & CONTACT
      ================================================== */}

      <section className="relative py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-8 rounded-[32px] border border-[#DFE7F1] bg-white p-7 shadow-sm md:grid-cols-2 md:items-center md:p-12"
          >
            <div>
              <SectionLabel>Connect With HAWZIM</SectionLabel>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#173B70] sm:text-4xl">
                Let's Move Your Cargo Forward.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#65758B] sm:text-base">
                Have a shipment requirement or need freight
                forwarding support? Get in touch with HAWZIM
                to discuss your cargo, destination and logistics needs.
              </p>

              <div className="mt-7 space-y-4">

                <div className="flex items-center gap-3">
                  <MapPin size={19} className="shrink-0 text-[#D94670]" />
                  <span className="text-sm text-[#65758B]">
                    Dubai, United Arab Emirates
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={19} className="shrink-0 text-[#D94670]" />
                  <a
                    href="tel:+971545482834"
                    className="text-sm text-[#65758B] hover:text-[#D94670]"
                  >
                    +971 54 548 2834
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={19} className="shrink-0 text-[#D94670]" />
                  <a
                    href="mailto:info@hawzim.com"
                    className="break-all text-sm text-[#65758B] hover:text-[#D94670]"
                  >
                    info@hawzim.com
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Globe2 size={19} className="shrink-0 text-[#D94670]" />
                  <a
                    href="https://www.hawzim.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#65758B] hover:text-[#D94670]"
                  >
                    www.hawzim.com
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D94670] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B8325A] hover:shadow-lg"
                >
                  Contact Us
                  <ArrowUpRight size={17} />
                </Link>

                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#173B70]/15 px-6 py-3.5 text-sm font-semibold text-[#173B70] transition-all hover:border-[#D94670] hover:bg-[#D94670] hover:text-white"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* DUBAI MAP */}

            <div className="relative h-[300px] overflow-hidden rounded-2xl border border-[#DFE7F1] bg-[#EEF3FA] sm:h-[380px]">
              <iframe
                title="Dubai UAE Map"
                src="https://maps.google.com/maps?q=Dubai%2C%20United%20Arab%20Emirates&t=&z=11&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          FINAL CTA
      ================================================== */}

      <section className="relative overflow-hidden bg-[#EEF3FA] py-20 sm:py-24">

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(23,59,112,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(23,59,112,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "42px 42px",
          }}
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto max-w-4xl px-4 text-center sm:px-6"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#D94670] shadow-sm">
            <Package size={31} />
          </div>

          <h2 className="mt-7 text-3xl font-bold leading-tight text-[#173B70] sm:text-4xl lg:text-5xl">
            Your Cargo Deserves
            <span className="block bg-gradient-to-r from-[#D94670] to-[#173B70] bg-clip-text text-transparent">
              The Right Journey.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#65758B] sm:text-base">
            Whether your shipment moves by air, sea or road,
            HAWZIM is ready to discuss your freight requirements
            and support your logistics coordination needs.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D94670] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#D94670]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B8325A]"
          >
            Discuss Your Shipment
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </section>

    </main>
  );
}