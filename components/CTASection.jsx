
"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const CTASection = () => {
  return (
    <section className="w-full bg-[#F8FAFD] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div
          className="
            relative overflow-hidden
            rounded-3xl
            min-h-[340px]
            sm:min-h-[360px]
            lg:min-h-[380px]
            border border-[#DCE3ED]
            shadow-[0_20px_60px_rgba(23,59,112,0.15)]
          "
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/cta.jpg')",
            }}
          />

          {/* Overlay */}
          <div
            className="
              absolute inset-0
              bg-gradient-to-r
              from-[#102B50]/95
              via-[#173B70]/85
              to-[#D94670]/30
            "
          />

          {/* Soft Glow */}
          <div
            className="
              absolute -right-24 -top-24
              h-72 w-72
              rounded-full
              bg-[#D94670]/20
              blur-3xl
            "
          />

          {/* Content */}
          <div
            className="
              relative z-10
              flex min-h-[340px]
              items-center
              sm:min-h-[360px]
              lg:min-h-[380px]
            "
          >
            <div className="w-full max-w-2xl px-6 py-10 sm:px-10 sm:py-12 lg:px-14">

              {/* Eyebrow */}
              <div
                className="
                  inline-flex items-center gap-2
                  rounded-full
                  border border-white/20
                  bg-white/10
                  px-3 py-1.5
                  text-[9px] font-semibold
                  uppercase tracking-[0.25em]
                  text-white/85
                  backdrop-blur-md
                  sm:text-[10px]
                "
              >
                <Sparkles className="size-3.5 text-[#F28BA7]" />
                HAWZIM Shipping & Logistics
              </div>

              {/* Heading */}
              <h2
                className="
                  mt-4
                  max-w-xl
                  font-heading
                  text-3xl
                  font-semibold
                  leading-[1.08]
                  tracking-tight
                  text-white
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Your Cargo Deserves
                <span className="block italic text-[#F28BA7]">
                  the Right Journey.
                </span>
              </h2>

              {/* Description */}
              <p
                className="
                  mt-4
                  max-w-xl
                  text-sm
                  leading-6
                  text-white/75
                  sm:text-base
                  sm:leading-7
                "
              >
                From air and sea freight to road transportation and
                international shipping coordination, let HAWZIM help
                you plan your cargo movement with clear communication
                and dependable support.
              </p>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">

                <Link
                  href="/contact"
                  className="
                    inline-flex
                    min-h-11
                    w-fit
                    items-center
                    justify-center
                    gap-2
                    rounded-full
                    bg-white
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    text-[#173B70]
                    shadow-[0_8px_25px_rgba(0,0,0,0.16)]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:bg-[#FCECF1]
                    hover:text-[#D94670]
                    hover:shadow-[0_12px_30px_rgba(0,0,0,0.22)]
                  "
                >
                  Get a Free Quote
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  href="/services"
                  className="
                    inline-flex
                    min-h-11
                    w-fit
                    items-center
                    justify-center
                    rounded-full
                    border border-white/25
                    bg-white/10
                    px-6
                    py-3
                    text-sm
                    font-medium
                    text-white
                    backdrop-blur-md
                    transition-all
                    duration-300
                    hover:border-white/40
                    hover:bg-white/20
                  "
                >
                  Explore Our Services
                </Link>

              </div>

              {/* Trust Highlights */}
              <div
                className="
                  mt-5
                  flex flex-wrap
                  items-center gap-x-5 gap-y-2
                  text-[10px]
                  font-medium
                  text-white/65
                  sm:text-xs
                "
              >
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-[#F28BA7]" />
                  Customer-Focused Support
                </span>

                <span className="text-white/30">•</span>

                <span>Flexible Freight Options</span>

                <span className="text-white/30">•</span>

                <span>Clear Communication</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
