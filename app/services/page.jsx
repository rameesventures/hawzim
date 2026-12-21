"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Plane,
  Ship,
  Truck,
  FileCheck,
  Globe2,
  PackageCheck,
  ShieldCheck,
  MessageCircle,
  Headset,
  X,
  ClipboardCheck,
  MapPin,
  Package,
  ChevronRight,
  Check,
} from "lucide-react";

// BRAND COLORS
const NAVY = "#173B70";
const ROSE = "#D94670";
const DEEP = "#102B50";

const WA = "https://wa.me/971545482834";

// ANIMATION
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const viewport = {
  once: true,
  amount: 0.12,
};

// ========================================
// SERVICES DATA
// ========================================

const services = [
  {
    id: "air-freight",
    number: "01",
    title: "Air Freight",
    subtitle: "Fast & Efficient Air Cargo Solutions",
    tag: "AIR CARGO",

    image: "/hero/air-freight.jpg",
    imageAlt: "Air cargo aircraft at an international airport",

    icon: Plane,

    shortDescription:
      "Air freight coordination from Dubai for businesses moving time-sensitive cargo to international destinations.",

    fullDescription:
      "Our air freight service supports businesses that need to move cargo internationally by air. From shipment planning to coordinating the freight process, HAWZIM helps you understand available options based on your cargo, destination and requirements.",

    offers: [
      "Air cargo shipment coordination from Dubai.",
      "Support with shipment and cargo information.",
      "Coordination based on destination and cargo requirements.",
      "Communication support throughout the shipping process.",
    ],

    process: [
      "Share cargo dimensions, weight and destination.",
      "Review suitable air freight options and availability.",
      "Confirm shipment details and coordinate next steps.",
    ],

    info: [
      "Cargo description",
      "Weight and dimensions",
      "Origin and destination",
      "Preferred shipping date",
    ],
  },

  {
    id: "sea-freight",
    number: "02",
    title: "Sea Freight",
    subtitle: "Flexible Ocean Shipping Solutions",
    tag: "OCEAN SHIPPING",

    image: "/hero/sea-freight.jpg",
    imageAlt: "Container ship carrying freight containers at sea",

    icon: Ship,

    shortDescription:
      "FCL and LCL sea freight coordination for businesses shipping commercial cargo internationally.",

    fullDescription:
      "Sea freight is a practical option for businesses moving larger shipments or planning cost-conscious international cargo movement. HAWZIM supports FCL and LCL freight coordination, depending on cargo requirements, route and carrier availability.",

    offers: [
      "Full Container Load (FCL) coordination.",
      "Less than Container Load (LCL) coordination.",
      "Support with shipment planning and cargo details.",
      "Freight coordination based on route and requirements.",
    ],

    process: [
      "Share cargo volume, type and destination.",
      "Discuss FCL or LCL options based on your shipment.",
      "Review the proposed arrangement and coordinate the shipment.",
    ],

    info: [
      "Cargo type and quantity",
      "Estimated volume",
      "Port of loading",
      "Port of destination",
    ],
  },

  {
    id: "road-freight",
    number: "03",
    title: "Road Freight",
    subtitle: "Land Transportation & Cargo Movement",
    tag: "LAND TRANSPORT",

    image: "/hero/road-freight.jpg",
    imageAlt: "Freight truck transporting cargo on a highway",

    icon: Truck,

    shortDescription:
      "Road freight coordination for local UAE, GCC and regional cross-border cargo movement.",

    fullDescription:
      "Our road freight support helps businesses coordinate cargo movement by land. Whether your shipment is moving within the UAE or requires regional cross-border transportation, we help coordinate suitable transport arrangements based on route and shipment needs.",

    offers: [
      "Local UAE road freight coordination.",
      "GCC and regional transport coordination.",
      "Support with shipment and delivery requirements.",
      "Transport planning based on route availability.",
    ],

    process: [
      "Provide collection and delivery locations.",
      "Share cargo details and handling requirements.",
      "Discuss available transport arrangements and coordinate next steps.",
    ],

    info: [
      "Collection location",
      "Delivery destination",
      "Cargo details",
      "Required movement date",
    ],
  },

  {
    id: "customs-clearance",
    number: "04",
    title: "Customs Clearance Support",
    subtitle: "Documentation & Customs Coordination",
    tag: "DOCUMENTATION",

    image: "/hero/custom.jpg",
    imageAlt: "Cargo documentation and customs inspection",

    icon: FileCheck,

    shortDescription:
      "Support with customs-related documentation and coordination for import and export shipments.",

    fullDescription:
      "Customs documentation is an important part of international cargo movement. HAWZIM supports customers with documentation coordination and customs clearance-related processes in line with applicable UAE requirements. Specific requirements may vary depending on cargo type and shipment destination.",

    offers: [
      "Guidance on shipment documentation requirements.",
      "Import and export documentation coordination.",
      "Support with customs-related processes.",
      "Coordination based on applicable shipment requirements.",
    ],

    process: [
      "Share shipment details and available documents.",
      "Review documentation requirements relevant to the cargo.",
      "Coordinate next steps with relevant parties, as applicable.",
    ],

    info: [
      "Commercial invoice",
      "Packing list",
      "Cargo description",
      "Origin and destination",
    ],
  },

  {
    id: "import-export",
    number: "05",
    title: "Import & Export",
    subtitle: "International Trade Logistics Support",
    tag: "TRADE LOGISTICS",

    image: "/hero/import-export.jpg",
    imageAlt: "International cargo pallets prepared for import and export",

    icon: PackageCheck,

    shortDescription:
      "Logistics coordination for businesses importing goods into or exporting goods from the UAE.",

    fullDescription:
      "Moving goods across borders involves multiple logistics requirements. HAWZIM supports businesses with import and export shipment coordination, helping them plan cargo movement and understand the logistics steps involved in their shipments.",

    offers: [
      "Import shipment coordination into the UAE.",
      "Export shipment coordination from the UAE.",
      "Support with shipment planning and documentation.",
      "Coordination across relevant freight services.",
    ],

    process: [
      "Tell us whether your shipment is an import or export.",
      "Share cargo, origin, destination and document details.",
      "Discuss suitable freight arrangements and coordinate next steps.",
    ],

    info: [
      "Import or export",
      "Cargo description",
      "Origin and destination",
      "Available shipping documents",
    ],
  },

  {
    id: "international-forwarding",
    number: "06",
    title: "International Freight Forwarding",
    subtitle: "Connecting Shipments Across Borders",
    tag: "GLOBAL SHIPPING",

    image: "/hero/international.jpg",
    imageAlt: "International logistics containers at a port",

    icon: Globe2,

    shortDescription:
      "Air, sea and road freight coordination to support international cargo movement from origin to destination.",

    fullDescription:
      "International freight forwarding involves coordinating the movement of cargo across different locations and transport methods. HAWZIM helps businesses plan international shipments through air, sea and road freight options, depending on cargo, route and logistics requirements.",

    offers: [
      "International shipment planning and coordination.",
      "Air, sea and road freight options.",
      "Origin-to-destination logistics coordination.",
      "Communication support for shipment requirements.",
    ],

    process: [
      "Share shipment origin, destination and cargo information.",
      "Explore suitable transport modes and routing options.",
      "Confirm the proposed arrangement and coordinate the shipment.",
    ],

    info: [
      "Origin country and city",
      "Destination country and city",
      "Cargo type and volume",
      "Preferred transport mode",
    ],
  },
];

// ========================================
// WHY CHOOSE HAWZIM
// ========================================

const whyChoose = [
  {
    icon: Headset,
    title: "Customer-Focused Support",
    description:
      "We take time to understand your cargo requirements and help you explore suitable shipping options.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear Shipment Coordination",
    description:
      "We focus on clear communication and coordination throughout the freight planning process.",
  },
  {
    icon: ShieldCheck,
    title: "Careful Logistics Planning",
    description:
      "We consider cargo details, destination and transport requirements when coordinating shipments.",
  },
];

// ========================================
// HOW IT WORKS
// ========================================

const steps = [
  {
    number: "01",
    title: "Share Your Cargo Details",
    description:
      "Tell us about your cargo, shipment origin, destination and transportation requirements.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Explore Shipping Options",
    description:
      "We review your requirements and discuss suitable freight options based on availability.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Coordinate Your Shipment",
    description:
      "Once the details are confirmed, we coordinate the next steps for your freight movement.",
    icon: CheckCircle2,
  },
];

// ========================================
// COMPACT SERVICE POPUP
// ========================================

function ServicePopup({ service, onClose }) {
  const Icon = service.icon;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const message = encodeURIComponent(
    `Hello HAWZIM, I would like to know more about ${service.title}.`
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 z-[200]
        flex items-center justify-center
        overflow-y-auto
        bg-[#07172D]/75
        p-3 backdrop-blur-sm
        sm:p-5
      "
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-popup-title"
    >
      <motion.article
        initial={{
          opacity: 0,
          y: 30,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          y: 20,
          scale: 0.98,
        }}
        transition={{
          duration: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          relative my-auto flex
          max-h-[90vh]
          w-full max-w-4xl
          flex-col overflow-hidden
          rounded-2xl sm:rounded-3xl
          bg-[#F8FAFD]
          shadow-2xl
        "
      >
        {/* CLOSE BUTTON */}

        <button
          onClick={onClose}
          type="button"
          aria-label="Close service details"
          className="
            absolute right-3 top-3 z-30
            flex h-9 w-9 items-center justify-center
            rounded-full
            border border-white/30
            bg-black/40 text-white
            backdrop-blur-md
            transition
            hover:rotate-90 hover:bg-[#D94670]
            sm:right-4 sm:top-4
          "
        >
          <X size={19} />
        </button>

        {/* POPUP IMAGE HEADER */}

        <div className="
          relative h-[170px]
          shrink-0 overflow-hidden
          sm:h-[205px] lg:h-[225px]
        ">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 900px"
            className="object-cover"
          />

          <div className="
            absolute inset-0
            bg-gradient-to-t
            from-[#07172D]
            via-[#07172D]/35
            to-black/10
          " />

          <div className="
            absolute inset-x-0 bottom-0
            p-4 sm:p-6
          ">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="
                rounded-full border border-white/25
                bg-white/15 px-3 py-1.5
                text-[9px] font-bold
                tracking-[0.16em] text-white
                backdrop-blur-md
              ">
                HAWZIM SERVICES
              </span>

              <span className="
                rounded-full bg-[#D94670]
                px-3 py-1.5
                text-[9px] font-bold
                tracking-[0.14em] text-white
              ">
                {service.tag}
              </span>
            </div>

            <div className="flex items-end gap-3">
              <div className="
                hidden h-11 w-11 shrink-0
                items-center justify-center
                rounded-xl bg-white/15
                text-white backdrop-blur-md
                sm:flex
              ">
                <Icon size={22} />
              </div>

              <div>
                <p className="
                  mb-1 text-[10px] font-semibold
                  uppercase tracking-[0.18em]
                  text-white/70
                ">
                  Service {service.number} · Dubai, UAE
                </p>

                <h2
                  id="service-popup-title"
                  className="
                    max-w-3xl text-2xl font-bold
                    leading-tight text-white
                    sm:text-3xl
                  "
                >
                  {service.title}
                </h2>

                <p className="
                  mt-1 max-w-2xl
                  text-xs leading-5 text-white/80
                  sm:text-sm
                ">
                  {service.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SCROLLABLE POPUP CONTENT */}

        <div className="
          min-h-0 overflow-y-auto
          overscroll-contain
        ">
          <div className="
            grid gap-5 p-4
            sm:p-6
            lg:grid-cols-[minmax(0,1fr)_245px]
            lg:gap-6 lg:p-7
          ">

            {/* LEFT CONTENT */}

            <div className="min-w-0">

              {/* ABOUT SERVICE */}

              <section className="
                mb-5 border-b
                border-[#173B70]/10 pb-5
              ">
                <span className="
                  text-[10px] font-bold
                  uppercase tracking-[0.2em]
                  text-[#D94670]
                ">
                  Overview
                </span>

                <h3 className="
                  mt-2 text-xl font-bold
                  text-[#173B70] sm:text-2xl
                ">
                  About This Service
                </h3>

                <p className="
                  mt-3 text-[13px]
                  leading-6 text-slate-600
                  sm:text-sm
                ">
                  {service.fullDescription}
                </p>
              </section>

              {/* WHAT WE OFFER */}

              <section className="mb-6">
                <div className="
                  mb-3 flex items-center gap-3
                ">
                  <span className="
                    h-7 w-1 rounded-full
                    bg-[#D94670]
                  " />

                  <div>
                    <span className="
                      text-[10px] font-bold
                      uppercase tracking-[0.18em]
                      text-[#D94670]
                    ">
                      Service Highlights
                    </span>

                    <h3 className="
                      text-lg font-bold
                      text-[#173B70] sm:text-xl
                    ">
                      What We Offer
                    </h3>
                  </div>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {service.offers.map((item, index) => (
                    <div
                      key={index}
                      className="
                        flex items-start gap-2.5
                        rounded-xl border
                        border-[#173B70]/10
                        bg-white p-3
                        transition
                        hover:border-[#D94670]/30
                        hover:shadow-md
                      "
                    >
                      <span className="
                        mt-0.5 flex h-6 w-6 shrink-0
                        items-center justify-center
                        rounded-full bg-[#D94670]/10
                        text-[#D94670]
                      ">
                        <Check size={15} />
                      </span>

                      <p className="
                        text-xs leading-5
                        text-slate-600 sm:text-[13px]
                      ">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* HOW IT WORKS */}

              <section className="mb-6">
                <div className="
                  mb-3 flex items-center gap-3
                ">
                  <span className="
                    h-7 w-1 rounded-full
                    bg-[#173B70]
                  " />

                  <div>
                    <span className="
                      text-[10px] font-bold
                      uppercase tracking-[0.18em]
                      text-[#D94670]
                    ">
                      Our Approach
                    </span>

                    <h3 className="
                      text-lg font-bold
                      text-[#173B70] sm:text-xl
                    ">
                      How It Works
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  {service.process.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-3"
                    >
                      <div className="
                        flex h-8 w-8 shrink-0
                        items-center justify-center
                        rounded-lg bg-[#173B70]
                        text-[10px] font-bold
                        text-white
                      ">
                        0{index + 1}
                      </div>

                      <p className="
                        flex-1 border-b
                        border-[#173B70]/10 pb-3
                        text-xs leading-6
                        text-slate-600 sm:text-[13px]
                      ">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* INFORMATION REQUIRED */}

              <section className="
                rounded-2xl border
                border-[#D94670]/15
                bg-[#D94670]/5 p-4
              ">
                <div className="flex items-center gap-3">
                  <div className="
                    flex h-9 w-9
                    items-center justify-center
                    rounded-lg bg-white
                    text-[#D94670]
                  ">
                    <ClipboardCheck size={20} />
                  </div>

                  <div>
                    <span className="
                      text-[10px] font-bold
                      uppercase tracking-[0.16em]
                      text-[#D94670]
                    ">
                      To Get Started
                    </span>

                    <h3 className="
                      text-lg font-bold
                      text-[#173B70]
                    ">
                      Information We May Need
                    </h3>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {service.info.map((item) => (
                    <span
                      key={item}
                      className="
                        rounded-full border
                        border-[#173B70]/10
                        bg-white px-2.5 py-1.5
                        text-[11px] font-medium
                        text-slate-600
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>

              <p className="
                mt-4 text-[11px]
                leading-5 text-slate-500
              ">
                Service options, routing, schedules and availability depend
                on cargo details, destination, carrier and applicable
                shipment requirements. Contact our team to discuss your
                specific shipment.
              </p>
            </div>

            {/* RIGHT ENQUIRY CARD */}

            <aside className="
              h-fit rounded-2xl
              border border-[#173B70]/10
              bg-white p-4
              shadow-[0_8px_25px_rgba(23,59,112,0.06)]
              lg:sticky lg:top-3
            ">
              <div className="
                flex h-10 w-10
                items-center justify-center
                rounded-xl bg-[#173B70]
                text-white
              ">
                <Icon size={23} />
              </div>

              <p className="
                mt-4 text-[9px] font-bold
                uppercase tracking-[0.16em]
                text-[#D94670]
              ">
                Need This Service?
              </p>

              <h3 className="
                mt-2 text-xl font-bold
                leading-tight text-[#173B70]
              ">
                Let&apos;s Discuss Your Shipment.
              </h3>

              <p className="
                mt-2 text-xs leading-6
                text-slate-600
              ">
                Share your cargo details and destination. Our team can help
                you discuss suitable logistics options.
              </p>

              <div className="
                my-4 space-y-3
                border-y border-[#173B70]/10
                py-4
              ">
                <div className="
                  flex items-center gap-2.5
                  text-xs text-slate-600
                ">
                  <MapPin
                    size={17}
                    className="shrink-0 text-[#D94670]"
                  />
                  Dubai, United Arab Emirates
                </div>

                <div className="
                  flex items-center gap-2.5
                  text-xs text-slate-600
                ">
                  <MessageCircle
                    size={17}
                    className="shrink-0 text-[#D94670]"
                  />
                  Direct enquiry support
                </div>

                <div className="
                  flex items-center gap-2.5
                  text-xs text-slate-600
                ">
                  <Package
                    size={17}
                    className="shrink-0 text-[#D94670]"
                  />
                  Cargo-specific options
                </div>
              </div>

              <Link
                href={`/contact?service=${service.id}`}
                onClick={onClose}
                className="
                  flex w-full items-center
                  justify-center gap-2
                  rounded-full bg-[#173B70]
                  px-4 py-3 text-xs font-bold
                  text-white transition
                  hover:-translate-y-0.5
                  hover:bg-[#D94670]
                "
              >
                Get a Free Quote
                <ArrowUpRight size={17} />
              </Link>

              <a
                href={`${WA}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-2 flex w-full items-center
                  justify-center gap-2
                  rounded-full border
                  border-[#173B70]/15
                  bg-white px-4 py-3
                  text-xs font-bold
                  text-[#173B70] transition
                  hover:border-[#D94670]
                  hover:text-[#D94670]
                "
              >
                <MessageCircle size={17} />
                Enquire on WhatsApp
              </a>

              <button
                type="button"
                onClick={onClose}
                className="
                  mt-3 flex w-full
                  items-center justify-center gap-2
                  text-[11px] font-semibold
                  text-slate-500 transition
                  hover:text-[#D94670]
                "
              >
                Back to all services
                <ChevronRight size={14} />
              </button>
            </aside>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

// ========================================
// MAIN SERVICES PAGE
// ========================================

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);

  const closePopup = useCallback(() => {
    setSelectedService(null);
  }, []);

  return (
    <main className="overflow-hidden bg-[#F8FAFD] text-[#173B70]">

      {/* ==================================
          HERO SECTION
      ================================== */}

      <section className="
        relative isolate overflow-hidden
        bg-[#F8FAFD]
        py-20 sm:py-24 lg:py-28
      ">
        <div
          className="
            pointer-events-none absolute
            inset-0 -z-10
          "
          style={{
            backgroundImage:
              "linear-gradient(rgba(23,59,112,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(23,59,112,0.045) 1px, transparent 1px)",
            backgroundSize: "46px 46px",
          }}
        />

        <div className="
          pointer-events-none absolute
          -left-32 top-0 -z-10
          h-80 w-80 rounded-full
          bg-[#D94670]/10 blur-[120px]
        " />

        <div className="
          pointer-events-none absolute
          -right-32 bottom-0 -z-10
          h-80 w-80 rounded-full
          bg-[#173B70]/10 blur-[120px]
        " />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="
            relative mx-auto max-w-4xl
            px-4 text-center sm:px-6
          "
        >
          <motion.div
            variants={fadeUp}
            className="
              mb-5 inline-flex items-center
              gap-2 rounded-full
              border border-[#D94670]/20
              bg-[#D94670]/5 px-4 py-2
              text-[10px] font-bold
              uppercase tracking-[0.18em]
              text-[#D94670]
            "
          >
            <Sparkles size={13} />
            Our Services
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="
              text-4xl font-bold
              tracking-tight text-[#173B70]
              sm:text-5xl lg:text-6xl
            "
          >
            Logistics Solutions

            <span className="
              block bg-gradient-to-r
              from-[#D94670] to-[#173B70]
              bg-clip-text text-transparent
            ">
              That Move Business.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="
              mx-auto mt-6 max-w-2xl
              text-sm leading-8
              text-slate-600 sm:text-base
            "
          >
            From air and sea freight to road transportation and
            international forwarding, HAWZIM supports your cargo
            movement with customer-focused logistics coordination
            from Dubai, UAE.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="
              mt-8 flex flex-wrap
              justify-center gap-3
            "
          >
            <Link
              href="/contact"
              className="
                inline-flex items-center
                gap-2 rounded-full
                bg-[#173B70] px-6 py-3.5
                text-sm font-semibold
                text-white transition
                hover:-translate-y-1
                hover:bg-[#D94670]
              "
            >
              Get a Free Quote
              <ArrowUpRight size={16} />
            </Link>

            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center
                gap-2 rounded-full
                bg-[#D94670] px-6 py-3.5
                text-sm font-semibold
                text-white transition
                hover:-translate-y-1
                hover:bg-[#173B70]
              "
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="
              mt-8 flex items-center
              justify-center gap-2
              text-xs font-medium
              text-slate-500
            "
          >
            <span className="
              h-2 w-2 rounded-full
              bg-[#D94670]
            " />
            Based in Dubai, United Arab Emirates
          </motion.div>
        </motion.div>
      </section>

      {/* ==================================
          SERVICES CARDS
      ================================== */}

      <section
        id="all-services"
        className="relative py-20 sm:py-24"
      >
        <div className="
          mx-auto max-w-7xl
          px-4 sm:px-6 lg:px-8
        ">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="
              mb-10 flex flex-col gap-5
              md:flex-row md:items-end
              md:justify-between
            "
          >
            <div className="max-w-2xl">
              <span className="
                inline-flex rounded-full
                bg-[#D94670]/10 px-4 py-2
                text-[10px] font-bold
                uppercase tracking-[0.17em]
                text-[#D94670]
              ">
                Freight & Logistics
              </span>

              <h2 className="
                mt-4 text-3xl font-bold
                leading-tight tracking-tight
                text-[#173B70] sm:text-4xl
              ">
                Explore Our Freight

                <span className="
                  block text-[#D94670]
                ">
                  & Logistics Services.
                </span>
              </h2>

              <p className="
                mt-4 max-w-xl
                text-sm leading-7
                text-slate-600
              ">
                Discover the services we offer to support your cargo
                movement. Select a service to explore its details
                and coordination process.
              </p>
            </div>

            <Link
              href="/contact"
              className="
                inline-flex w-fit shrink-0
                items-center gap-2
                rounded-full border
                border-[#173B70]/15
                bg-white px-5 py-3
                text-xs font-semibold
                text-[#173B70] shadow-sm
                transition
                hover:border-[#D94670]
                hover:text-[#D94670]
              "
            >
              Discuss Your Shipment
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="
              grid gap-6
              sm:grid-cols-2 lg:grid-cols-3
            "
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  variants={fadeUp}
                  onClick={() => setSelectedService(service)}
                  aria-label={`View ${service.title} details`}
                  className="
                    group overflow-hidden
                    rounded-[26px]
                    border border-[#173B70]/10
                    bg-white text-left
                    shadow-[0_8px_30px_rgba(23,59,112,0.045)]
                    transition-all duration-500
                    hover:-translate-y-2
                    hover:border-[#D94670]/40
                    hover:shadow-[0_22px_50px_rgba(23,59,112,0.13)]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#D94670]
                  "
                >
                  {/* CARD IMAGE */}

                  <div className="
                    relative h-56
                    overflow-hidden sm:h-60
                  ">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="
                        (max-width: 640px) 100vw,
                        (max-width: 1024px) 50vw,
                        33vw
                      "
                      className="
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                      "
                    />

                    <div className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-[#07172D]/85
                      via-[#07172D]/15
                      to-transparent
                    " />

                    <span className="
                      absolute left-5 top-5
                      rounded-full border
                      border-white/25
                      bg-white/15 px-3 py-2
                      text-[9px] font-bold
                      tracking-[0.16em]
                      text-white backdrop-blur-md
                    ">
                      {service.tag}
                    </span>

                    <span className="
                      absolute right-5 top-5
                      text-sm font-bold
                      tracking-[0.15em]
                      text-white/85
                    ">
                      {service.number}
                    </span>

                    <div className="
                      absolute bottom-5 left-5
                      flex h-12 w-12
                      items-center justify-center
                      rounded-2xl bg-[#D94670]
                      text-white shadow-lg
                      transition duration-500
                      group-hover:scale-110
                      group-hover:rotate-3
                    ">
                      <Icon size={23} />
                    </div>
                  </div>

                  {/* CARD CONTENT */}

                  <div className="p-6 sm:p-7">
                    <h3 className="
                      text-xl font-bold
                      text-[#173B70]
                      transition-colors
                      group-hover:text-[#D94670]
                    ">
                      {service.title}
                    </h3>

                    <p className="
                      mt-2 text-xs font-semibold
                      text-[#D94670]
                    ">
                      {service.subtitle}
                    </p>

                    <p className="
                      mt-3 min-h-[72px]
                      text-sm leading-7
                      text-slate-600
                    ">
                      {service.shortDescription}
                    </p>

                    <div className="
                      mt-6 flex items-center
                      justify-between
                      border-t border-[#173B70]/10
                      pt-5
                    ">
                      <span className="
                        text-sm font-bold
                        text-[#173B70]
                        transition-colors
                        group-hover:text-[#D94670]
                      ">
                        Explore Service
                      </span>

                      <span className="
                        flex h-9 w-9
                        items-center justify-center
                        rounded-full bg-[#173B70]/5
                        text-[#173B70]
                        transition
                        group-hover:bg-[#D94670]
                        group-hover:text-white
                      ">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================
          WHY CHOOSE HAWZIM
      ================================== */}

      <section className="
        relative isolate overflow-hidden
        bg-[#102B50] py-20 sm:py-24
      ">
        <div
          className="
            pointer-events-none absolute
            inset-0 -z-10
          "
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="
          pointer-events-none absolute
          -right-32 top-0 -z-10
          h-80 w-80 rounded-full
          bg-[#D94670]/20 blur-[120px]
        " />

        <div className="
          relative mx-auto max-w-7xl
          px-4 sm:px-6 lg:px-8
        ">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="
              mx-auto mb-14
              max-w-2xl text-center
            "
          >
            <span className="
              text-xs font-bold
              uppercase tracking-[0.2em]
              text-[#F28AA7]
            ">
              The HAWZIM Difference
            </span>

            <h2 className="
              mt-4 text-3xl font-bold
              text-white sm:text-4xl
            ">
              Your Cargo. Our Commitment.
            </h2>

            <p className="
              mt-4 text-sm leading-7
              text-white/65 sm:text-base
            ">
              We believe logistics is more than moving goods.
              It is about understanding requirements, clear
              communication and thoughtful shipment coordination.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid gap-5 md:grid-cols-3"
          >
            {whyChoose.map((point, index) => {
              const Icon = point.icon;

              return (
                <motion.div
                  key={point.title}
                  variants={fadeUp}
                  className="
                    rounded-3xl
                    border border-white/10
                    bg-white/5 p-7
                    backdrop-blur-sm
                    transition
                    hover:-translate-y-2
                    hover:border-[#D94670]/50
                    hover:bg-white/10
                  "
                >
                  <div className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl bg-[#D94670]/15
                    text-[#F28AA7]
                  ">
                    <Icon size={26} />
                  </div>

                  <span className="
                    mt-7 block text-[10px]
                    font-bold tracking-[0.18em]
                    text-[#F28AA7]
                  ">
                    0{index + 1}
                  </span>

                  <h3 className="
                    mt-2 text-xl font-bold
                    text-white
                  ">
                    {point.title}
                  </h3>

                  <p className="
                    mt-3 text-sm leading-7
                    text-white/60
                  ">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================
          HOW IT WORKS
      ================================== */}

      <section className="relative py-20 sm:py-24">
        <div className="
          mx-auto max-w-7xl
          px-4 sm:px-6 lg:px-8
        ">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="mb-12 text-center"
          >
            <span className="
              text-xs font-bold
              uppercase tracking-[0.2em]
              text-[#D94670]
            ">
              Getting Started
            </span>

            <h2 className="
              mt-4 text-3xl font-bold
              text-[#173B70] sm:text-4xl
            ">
              Shipping Made Easier.
            </h2>

            <p className="
              mx-auto mt-4 max-w-xl
              text-sm leading-7
              text-slate-600
            ">
              Getting started with HAWZIM is simple. Share your
              requirements and let us discuss the right way to
              coordinate your shipment.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid gap-5 md:grid-cols-3"
          >
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="
                    rounded-3xl
                    border border-[#173B70]/10
                    bg-white p-7 shadow-sm
                    transition
                    hover:-translate-y-2
                    hover:shadow-lg
                  "
                >
                  <div className="
                    flex items-center
                    justify-between
                  ">
                    <span className="
                      text-xs font-bold
                      tracking-widest
                      text-[#D94670]
                    ">
                      STEP {step.number}
                    </span>

                    <div className="
                      flex h-12 w-12
                      items-center justify-center
                      rounded-full bg-[#D94670]/10
                      text-[#D94670]
                    ">
                      <Icon size={22} />
                    </div>
                  </div>

                  <h3 className="
                    mt-7 text-lg font-bold
                    text-[#173B70]
                  ">
                    {step.title}
                  </h3>

                  <p className="
                    mt-2 text-xs leading-6
                    text-slate-600
                  ">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================
          FINAL CTA
      ================================== */}

      <section className="
        relative overflow-hidden
        bg-[#EEF2F8] py-20 sm:py-24
      ">
        <div
          className="
            pointer-events-none absolute
            inset-0
          "
          style={{
            backgroundImage:
              "linear-gradient(rgba(23,59,112,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(23,59,112,0.04) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        <div className="
          pointer-events-none absolute
          -right-20 top-0
          h-72 w-72 rounded-full
          bg-[#D94670]/10 blur-[100px]
        " />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="
            relative mx-auto max-w-3xl
            px-4 text-center sm:px-6
          "
        >
          <div className="
            mx-auto flex h-16 w-16
            items-center justify-center
            rounded-2xl bg-white
            text-[#D94670] shadow-sm
          ">
            <Globe2 size={30} />
          </div>

          <h2 className="
            mt-7 text-3xl font-bold
            leading-tight text-[#173B70]
            sm:text-4xl
          ">
            Planning Your Next Shipment?

            <span className="
              mt-1 block text-[#D94670]
            ">
              Let&apos;s Move It Forward.
            </span>
          </h2>

          <p className="
            mx-auto mt-5 max-w-xl
            text-sm leading-7
            text-slate-600 sm:text-base
          ">
            Tell us about your cargo and destination. Get in touch
            with HAWZIM to discuss your freight requirements and
            available logistics options.
          </p>

          <div className="
            mt-8 flex flex-wrap
            justify-center gap-3
          ">
            <Link
              href="/contact"
              className="
                inline-flex items-center
                gap-2 rounded-full
                bg-[#173B70] px-7 py-3.5
                text-sm font-semibold
                text-white transition
                hover:-translate-y-1
                hover:bg-[#D94670]
                hover:shadow-lg
              "
            >
              Get a Free Quote
              <ArrowUpRight size={17} />
            </Link>

            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center
                gap-2 rounded-full
                border border-[#173B70]/15
                bg-white px-7 py-3.5
                text-sm font-semibold
                text-[#173B70] transition
                hover:-translate-y-1
                hover:border-[#D94670]
                hover:text-[#D94670]
                hover:shadow-lg
              "
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>

          <p className="
            mt-7 text-xs font-medium
            text-slate-500
          ">
            HAWZIM Shipping & Logistics LLC · Dubai, UAE
          </p>
        </motion.div>
      </section>

      {/* ==================================
          SERVICE POPUP
      ================================== */}

      <AnimatePresence>
        {selectedService && (
          <ServicePopup
            service={selectedService}
            onClose={closePopup}
          />
        )}
      </AnimatePresence>

    </main>
  );
}