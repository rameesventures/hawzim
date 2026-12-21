
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  Plane,
  Ship,
  Truck,
  FileCheck,
  Globe2,
  PackageCheck,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { FaWhatsapp } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      name: "Air Freight from Dubai",
      description:
        "Air cargo and international air freight coordination from Dubai, UAE, for businesses shipping time-sensitive goods to overseas destinations.",
      image: "/hero/air-freight.jpg",
      icon: Plane,
      tag: "Fast Cargo Movement",
    },
    {
      name: "Sea Freight & Ocean Shipping",
      description:
        "Sea freight forwarding for full container load (FCL) and less than container load (LCL) cargo, subject to route and carrier availability.",
      image: "/hero/sea-freight.jpg",
      icon: Ship,
      tag: "FCL & LCL Options",
    },
    {
      name: "Road Freight & Land Transport",
      description:
        "Road transportation and cross-border cargo movement for local UAE, GCC and regional shipping requirements, subject to route availability.",
      image: "/hero/road-freight.jpg",
      icon: Truck,
      tag: "Regional Transport",
    },
    {
      name: "Customs Clearance Support",
      description:
        "Customs documentation coordination and clearance support for import and export shipments in line with applicable UAE requirements.",
      image: "/hero/custom.jpg",
      icon: FileCheck,
      tag: "Documentation Support",
    },
    {
      name: "Import & Export",
      description:
        "Shipping coordination and logistics support for businesses moving goods into and out of the UAE.",
      image: "/hero/import-export.jpg",
      icon: PackageCheck,
      tag: "Trade Coordination",
    },
    {
      name: "International Freight Forwarding",
      description:
        "International shipping coordination across air, sea and road transport modes, with shipment planning between origin and destination.",
      image: "/hero/international.jpg",
      icon: Globe2,
      tag: "Global Shipping",
    },
  ];

  return (
    <section className="w-full bg-[#F8FAFD] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">

        {/* =====================================
            SECTION HEADING
        ====================================== */}

        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">

          <div className="max-w-2xl">

            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D94670]">
              <Sparkles className="size-4" />
              HAWZIM Shipping & Logistics
            </p>

            <h2 className="font-heading text-3xl font-medium tracking-tight text-[#173B70] sm:text-4xl lg:text-5xl">
              Shipping Solutions.
              <span className="text-[#D94670]">
                {" "}Global Connections.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              From air and sea freight to road transportation and
              customs documentation support, explore logistics
              solutions designed around your business shipping needs.
            </p>

          </div>

          {/* Desktop CTA */}

          <Link
            href="/contact"
            className="hidden shrink-0 sm:block"
          >
            <Button
              variant="outline"
              className="
                border-[#D94670]/40
                text-[#173B70]
                transition-all
                hover:border-[#D94670]
                hover:bg-[#FFF0F4]
                hover:text-[#D94670]
              "
            >
              Get a Freight Quote
              <ArrowUpRight className="ml-2 size-4" />
            </Button>
          </Link>

        </div>

        {/* =====================================
            SERVICES GRID
        ====================================== */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Card
                key={service.name}
                className="
                  group overflow-hidden
                  rounded-2xl
                  border-[#E3EAF2]
                  bg-white
                  py-0
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#F0C5D2]
                  hover:shadow-[0_15px_40px_rgba(23,59,112,0.10)]
                "
              >

                {/* Image */}

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF0F7]">

                  <Image
                    src={service.image}
                    alt={`${service.name} - HAWZIM Shipping and Logistics`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />

                  {/* Image Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102D55]/55 via-transparent to-transparent opacity-80" />

                  {/* Service Icon */}

                  <div className="
                    absolute left-4 top-4
                    flex size-11
                    items-center justify-center
                    rounded-xl
                    border border-white/40
                    bg-white/90
                    text-[#D94670]
                    shadow-md
                    backdrop-blur-md
                  ">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </div>

                  {/* Service Tag */}

                  <span className="
                    absolute right-3 top-4
                    rounded-full
                    bg-white/90
                    px-3 py-1.5
                    text-[10px]
                    font-semibold
                    text-[#173B70]
                    backdrop-blur-sm
                  ">
                    {service.tag}
                  </span>

                  {/* Bottom Image Label */}

                  <div className="absolute bottom-4 left-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                      HAWZIM Logistics
                    </p>
                  </div>

                </div>

                {/* Service Details */}

                <CardContent className="p-5 sm:p-6">

                  <h3 className="font-heading text-xl font-semibold leading-snug text-[#173B70]">
                    {service.name}
                  </h3>

                  <p className="mt-3 min-h-[96px] text-sm leading-6 text-slate-500">
                    {service.description}
                  </p>

                  <div className="my-4 h-px bg-[#E8EDF3]" />

                  {/* Enquiry Link */}

                  <Link
                    href="/services"
                    className="
                      inline-flex
                      items-center
                      gap-2
                      text-sm
                      font-semibold
                      text-[#D94670]
                      transition-colors
                      hover:text-[#173B70]
                    "
                  >
                    Enquire About This Service

                    <ArrowUpRight className="
                      size-4
                      transition-transform
                      group-hover:translate-x-1
                      group-hover:-translate-y-0.5
                    " />
                  </Link>

                </CardContent>

              </Card>
            );
          })}

        </div>

        {/* =====================================
            BOTTOM CTA
        ====================================== */}

        <div className="
          mt-8
          flex flex-col
          gap-5
          rounded-2xl
          border border-[#F0D9E1]
          bg-[#FFF3F6]
          p-6
          sm:mt-10
          sm:flex-row
          sm:items-center
          sm:justify-between
          sm:p-8
        ">

          <div>

            <h3 className="
              font-heading
              text-xl
              font-semibold
              text-[#173B70]
              sm:text-2xl
            ">
              Looking for the right shipping solution?
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Tell us about your cargo, origin and destination.
              Our team can help coordinate a suitable freight enquiry.
            </p>

          </div>

          {/* WhatsApp CTA */}

          <a
            href="https://wa.me/971545482834"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              min-h-12
              w-full
              shrink-0
              items-center
              justify-center
              gap-3
              rounded-xl
              bg-[#25D366]
              px-7
              py-3
              text-sm
              font-semibold
              text-white
              shadow-md
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-[#128C7E]
              hover:shadow-lg
              sm:w-auto
            "
          >
            <FaWhatsapp className="size-5" />
            Chat With Us on WhatsApp
          </a>

        </div>

        {/* Mobile CTA */}

        <div className="mt-5 sm:hidden">
          <Link href="/contact">
            <Button
              variant="outline"
              className="
                w-full
                border-[#D94670]/40
                text-[#173B70]
                hover:bg-[#FFF0F4]
              "
            >
              Get a Freight Quote
              <ArrowUpRight className="ml-2 size-4" />
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Services;
