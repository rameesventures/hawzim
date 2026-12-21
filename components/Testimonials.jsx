
"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const testimonials = [
  {
    quote:
      "The shipment requirements were explained clearly, and the coordination process was easy to understand. Communication made the experience much smoother.",
    name: "Adrian Fletcher",
    designation: "Air Freight",
    src: "/testimonials/testimonial1.jpg",
  },
  {
    quote:
      "We needed support with an international shipment. Having the freight options and documentation requirements explained helped us plan the movement better.",
    name: "Clara Bennett",
    designation: "Import Business",
    src: "/testimonials/testimonial2.jpg",
  },
  {
    quote:
      "The team understood our cargo requirements and helped us explore a suitable shipping option for our business needs.",
    name: "Hamdan Al Kaabi",
    designation: "Trading Business",
    src: "/testimonials/testimonial3.jpg",
  },
  {
    quote:
      "Getting clarity about FCL and LCL options helped us understand which sea freight arrangement would suit our shipment.",
    name: "Jaden van",
    designation: "Sea Freight Customer",
    src: "/testimonials/testimonial4.jpg",
  },
  {
    quote:
      "Clear communication about shipment documentation and coordination is important to our business. That is what we look for in a logistics partner.",
    name: "Haruki Senda",
    designation: "Import & Export Business",
    src: "/testimonials/testimonial5.jpg",
  },
  {
    quote:
      "Having air, sea and road freight options explained in one place made it easier to understand the shipping possibilities for our cargo.",
    name: "Liam Pretorius",
    designation: "Business Customer",
    src: "/testimonials/testimonial6.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F8FAFD] py-16 sm:py-20 lg:py-24">

      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-32 top-10 size-80 rounded-full bg-[#D94670]/10 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 size-80 rounded-full bg-[#173B70]/10 blur-[110px]" />

      {/* Subtle Background Grid */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#173B70 1px, transparent 1px), linear-gradient(90deg, #173B70 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">

          <div className="
            mb-5
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-[#E5D1DA]
            bg-white/80
            px-4 py-2
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.2em]
            text-primary
            shadow-sm
            sm:text-xs
          ">
            <Sparkles className="size-3.5" />
            Client Experiences
          </div>

          <h2 className="
            font-heading
            text-3xl
            font-semibold
            leading-tight
            tracking-tight
            text-[#173B70]
            sm:text-4xl
            lg:text-[46px]
          ">
            Every Shipment Matters.
            <span className="block text-primary">
              Every Relationship Counts.
            </span>
          </h2>

          <p className="
            mx-auto
            mt-4
            max-w-2xl
            text-sm
            leading-7
            text-slate-500
            sm:text-[15px]
          ">
            Strong logistics relationships begin with understanding,
            communication and coordination. Discover what matters
            most in a shipping experience.
          </p>

        </div>

        {/* Animated Testimonials */}

        <div className="mx-auto max-w-5xl">

          <AnimatedTestimonials
            testimonials={testimonials}
            autoplay={true}
          />

        </div>

        {/* Bottom Brand Message */}

        <div className="mt-10 text-center">

          <div className="mx-auto mb-4 h-px max-w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          <p className="
            text-xs
            font-semibold
            uppercase
            tracking-[0.22em]
            text-[#173B70]
          ">
            HAWZIM Shipping & Logistics LLC
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Your Cargo, Our Commitment.
          </p>

        </div>

      </div>
    </section>
  );
}
