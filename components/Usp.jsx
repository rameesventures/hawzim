
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Plane,
  Ship,
  Truck,
  FileCheck,
  Globe2,
  Headset,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  PackageCheck,
  Clock,
} from "lucide-react";

const leftUsps = [
  {
    icon: Globe2,
    number: "01",
    title: "Worldwide Shipping Coverage",
    tagline: "Your cargo, connected to 195+ countries and destinations.",
    description:
      "Global freight forwarding support through air, sea and road shipping solutions, connecting businesses to 195+ countries and destinations, subject to route and service availability.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "DG Cargo – Dubai to Qatar",
    tagline: "Specialised road freight coordination for dangerous goods.",
    description:
      "Dangerous goods road transport coordination from Dubai to Qatar, subject to cargo classification, required documentation, carrier acceptance and approvals.",
  },
  {
    icon: MapPin,
    number: "05",
    title: "Shipment Tracking & Regular Updates",
    tagline: "Stay informed throughout your cargo journey.",
    description:
      "Receive regular shipment updates through email, along with a tracking ID to help you follow your cargo movement.",
  },
  {
    icon: FileCheck,
    number: "07",
    title: "Without Documentation Hassle",
    tagline: "Simplifying your shipping experience.",
    description:
      "We help simplify the shipping process by guiding customers through documentation requirements and coordinating the necessary paperwork for their shipments.",
  },
];

const rightUsps = [
  {
    icon: Ship,
    number: "02",
    title: "Flexible Sea Freight",
    tagline: "Choose the cargo option that fits your shipment.",
    description:
      "FCL and LCL sea freight coordination to support different cargo volumes and international shipping requirements.",
  },
  {
    icon: Truck,
    number: "04",
    title: "Door-to-Door FTL & LTL",
    tagline: "From pickup to delivery, cargo movement made easier.",
    description:
      "Door-to-door freight coordination with Full Truck Load (FTL) and Less Than Truck Load (LTL) options based on your cargo and route requirements.",
  },
  {
    icon: Globe2,
    number: "06",
    title: "Dubai to Iraq Freight Forwarding",
    tagline: "Three transport options. One freight partner.",
    description:
      "Air, sea and road freight forwarding support from Dubai to Iraq, with flexible shipping options based on cargo type and delivery requirements.",
  },
  {
    icon: Headset,
    number: "08",
    title: "Personalised Shipment Support",
    tagline: "Your cargo requirements deserve individual attention.",
    description:
      "A coordination-focused approach to enquiries, shipment requirements and updates, helping you stay informed throughout the shipping process.",
  },
];

const Usp = () => {
  return (
    <section className="w-full overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="
              text-[10px] font-semibold uppercase
              tracking-[0.35em] text-[#D94670]
              sm:text-xs
            "
          >
            Why Choose HAWZIM Shipping & Logistics?
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="
              mt-3 font-heading
              text-3xl font-medium leading-[1.08]
              tracking-tight text-[#173B70]
              sm:text-4xl lg:text-5xl
            "
          >
            Moving your cargo.
            <span className="block italic text-[#D94670]">
              Connecting your world.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="
              mx-auto mt-5 max-w-2xl
              text-sm leading-7 text-slate-500
              sm:text-base
            "
          >
            From air, sea and road freight to customs documentation support,
            HAWZIM helps businesses coordinate their shipping requirements
            with practical logistics solutions.
          </motion.p>
        </div>

        {/* Main USP Layout */}
        <div
          className="
            mt-14 grid items-center gap-8
            lg:mt-20
            lg:grid-cols-[1fr_1.15fr_1fr]
            lg:gap-10
          "
        >
          {/* LEFT USP */}
          <div className="order-2 flex flex-col gap-5 lg:order-1">
            {leftUsps.map((usp, index) => (
              <USPCard
                key={usp.number}
                usp={usp}
                index={index}
                direction="left"
              />
            ))}
          </div>

          {/* CENTER IMAGE */}
          <div className="order-1 lg:order-2">
            <CenterImage />
          </div>

          {/* RIGHT USP */}
          <div className="order-3 flex flex-col gap-5">
            {rightUsps.map((usp, index) => (
              <USPCard
                key={usp.number}
                usp={usp}
                index={index + 3}
                direction="right"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------
   CENTER IMAGE
----------------------------------------- */

const CenterImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mx-auto max-w-105"
    >
      {/* Outer glow */}
      <div
        className="
          absolute -inset-5
          rounded-[40px]
          bg-[#D94670]/10
          blur-3xl
        "
      />

      {/* Image */}
      <div
        className="
          relative overflow-hidden
          rounded-[32px]
          border border-[#F2DCE3]
          bg-[#FFF7F9]
          shadow-[0_20px_70px_rgba(23,59,112,0.12)]
        "
      >
        <img
          src="/usp.png"
          alt="HAWZIM Shipping and Logistics cargo operations"
          className="
            
            w-full
            object-cover
            transition-transform duration-700
            hover:scale-[1.03]
          "
        />

        {/* Image overlay */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-linear-to-t
            from-[#173B70]/55
            via-transparent
            to-white/10
          "
        />

        {/* Floating badge */}
        <div
          className="
            absolute bottom-2 left-5 right-5
            rounded-2xl
            border border-white/50
            bg-white/85
            px-4 py-3
            shadow-[0_10px_35px_rgba(23,59,112,0.12)]
            backdrop-blur-xl
          "
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D94670]">
            HAWZIM Shipping & Logistics
          </p>

          <p className="mt-1 text-sm font-medium text-[#173B70]">
            Your Cargo, Our Commitment.
          </p>
        </div>
      </div>

      {/* Decorative circles */}
      <div
        className="
          absolute -right-5 -top-5
          hidden size-14 rounded-full
          border border-[#F2C7D4]
          bg-[#FFF2F6]
          sm:block
        "
      />

      <div
        className="
          absolute -bottom-4 -left-4
          hidden size-10 rounded-full
          border border-[#E2EAF4]
          bg-white
          sm:block
        "
      />
    </motion.div>
  );
};

/* ----------------------------------------
   USP CARD
----------------------------------------- */

const USPCard = ({ usp, index, direction }) => {
  const Icon = usp.icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: direction === "left" ? -25 : 25,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        margin: "-50px",
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.07,
        ease: "easeOut",
      }}
      whileHover={{
        y: -4,
      }}
      className="
        group relative
        rounded-2xl
        border border-[#E5EAF1]
        bg-white
        p-5
        shadow-[0_8px_30px_rgba(23,59,112,0.045)]
        transition-all duration-400
        hover:border-[#F0C5D2]
        hover:shadow-[0_15px_45px_rgba(23,59,112,0.10)]
        sm:p-6
      "
    >
      {/* Soft background glow */}
      <div
        className="
          pointer-events-none
          absolute -right-10 -top-10
          size-24 rounded-full
          bg-[#D94670]/5
          blur-2xl
          transition-all duration-500
          group-hover:bg-[#D94670]/10
        "
      />

      <div className="relative flex items-start gap-4">

        {/* Icon */}
        <div
          className="
            flex size-11 shrink-0
            items-center justify-center
            rounded-xl
            border border-[#F2DCE3]
            bg-[#FFF3F6]
            text-[#D94670]
            transition-all duration-300
            group-hover:scale-105
            group-hover:border-[#F0C5D2]
            group-hover:bg-[#FCE7ED]
          "
        >
          <Icon
            className="size-5"
            strokeWidth={1.7}
          />
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">

          {/* Number */}
          <div className="flex items-center gap-2">
            <span
              className="
                text-[9px] font-bold
                tracking-[0.18em]
                text-[#A5B4C7]
              "
            >
              {usp.number}
            </span>

            <span className="h-px w-5 bg-[#E5EAF1]" />
          </div>

          <h3
            className="
              mt-1
              font-heading
              text-base font-semibold
              leading-6 text-[#173B70]
              sm:text-lg
            "
          >
            {usp.title}
          </h3>
        </div>

        {/* Arrow */}
        <div
          className="
            hidden size-8 shrink-0
            items-center justify-center
            rounded-full
            border border-[#E5EAF1]
            text-[#D94670]
            opacity-0
            translate-y-1
            transition-all duration-300
            group-hover:translate-y-0
            group-hover:opacity-100
            sm:flex
          "
        >
          <ArrowUpRight className="size-3.5" />
        </div>
      </div>

      {/* Tagline */}
      <p
        className="
          relative mt-4
          text-xs font-medium
          leading-5 text-[#D94670]
          sm:text-[13px]
        "
      >
        {usp.tagline}
      </p>

      {/* Description */}
      <p
        className="
          relative mt-2
          text-[11px]
          leading-5 text-slate-500
          sm:text-xs
        "
      >
        {usp.description}
      </p>

      {/* Bottom accent */}
      <div
        className="
          absolute bottom-0 left-0
          h-0.5 w-0
          rounded-full
          bg-[#D94670]
          transition-all duration-500
          group-hover:w-full
        "
      />
    </motion.div>
  );
};

export default Usp;
