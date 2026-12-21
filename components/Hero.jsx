
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    Plane,
    Ship,
    Truck,
    FileCheck,
    Globe,
    PackageCheck,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const slides = [
    {
        id: 1,
        tag: "AIR FREIGHT FROM DUBAI",
        number: "01 / 06",
        title: "Move Your Cargo",
        highlight: "Across Borders",
        description:
            "Air cargo and international air freight coordination from Dubai, UAE, for businesses shipping time-sensitive goods to overseas destinations.",
        features: ["Time-Sensitive Cargo", "International Air Shipping", "Dubai-Based Coordination"],
        icon: Plane,
        image: "hero/air-freight.jpg",
        imageAlt: "Air freight cargo aircraft",
    },
    {
        id: 2,
        tag: "SEA FREIGHT & OCEAN SHIPPING",
        number: "02 / 06",
        title: "Ship More",
        highlight: "Spend Smarter",
        description:
            "Sea freight forwarding for full container load (FCL) and less than container load (LCL) cargo, subject to route and carrier availability.",
        features: ["FCL & LCL Shipments", "Ocean Freight Coordination", "Flexible Cargo Options"],
        icon: Ship,
        image: "/hero/sea-freight.jpg",
        imageAlt: "Container ship carrying cargo",
    },
    {
        id: 3,
        tag: "ROAD FREIGHT & LAND TRANSPORT",
        number: "03 / 06",
        title: "Connect Markets",
        highlight: "Move With Confidence",
        description:
            "Road transportation and cross-border cargo movement for local UAE, GCC and regional shipping requirements, subject to route availability.",
        features: ["UAE Transportation", "GCC Cargo Movement", "Regional Shipping"],
        icon: Truck,
        image: "/hero/road-freight.jpg",
        imageAlt: "Heavy freight truck on highway",
    },
    {
        id: 4,
        tag: "CUSTOMS CLEARANCE SUPPORT",
        number: "04 / 06",
        title: "Simplify Customs",
        highlight: "Ship With Clarity",
        description:
            "Customs documentation coordination and clearance support for import and export shipments in line with applicable UAE requirements.",
        features: ["Documentation Support", "Import & Export Coordination", "Customs Process Guidance"],
        icon: FileCheck,
        image: "/hero/custom.jpg",
        imageAlt: "Cargo customs documentation and inspection",
    },
    {
        id: 5,
        tag: "IMPORT & EXPORT",
        number: "05 / 06",
        title: "Import Goods",
        highlight: "Export Growth",
        description:
            "Shipping coordination and logistics support for businesses moving goods into and out of the UAE.",
        features: ["Import Coordination", "Export Coordination", "Business Shipping Support"],
        icon: PackageCheck,
        image: "/hero/import-export.jpg",
        imageAlt: "International import and export cargo",
    },
    {
        id: 6,
        tag: "INTERNATIONAL FREIGHT FORWARDING",
        number: "06 / 06",
        title: "One Connection",
        highlight: "Worldwide Movement",
        description:
            "International shipping coordination across air, sea and road transport modes, with shipment planning between origin and destination.",
        features: ["Air, Sea & Road", "International Coordination", "Shipment Planning"],
        icon: Globe,
        image: "/hero/international.jpg",
        imageAlt: "Global logistics and shipping network",
    },
];

const slideVariants = {
    initial: {
        opacity: 0,
        y: 25,
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: "easeOut",
            staggerChildren: 0.12,
        },
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: {
            duration: 0.3,
            ease: "easeIn",
        },
    },
};

const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
};

const Hero = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    const currentSlide = slides[activeSlide];
    const ActiveIcon = currentSlide.icon;

    const nextSlide = () => {
        setActiveSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative isolate min-h-[650px] overflow-hidden bg-[#FFFAFC] lg:min-h-[720px]">

            {/* BACKGROUND DECORATION */}
            <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#D94670]/5 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#173B70]/5 blur-3xl" />

            <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:min-h-[720px] lg:grid-cols-2 lg:gap-10 lg:px-6">

                {/* LEFT CONTENT */}
                <div className="relative z-10 order-2 lg:order-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSlide.id}
                            variants={slideVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                        >
                            {/* TAG */}
                            <motion.div
                                variants={itemVariants}
                                className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D94670]/20 bg-white px-4 py-2 shadow-sm"
                            >
                                <span className="h-2 w-2 rounded-full bg-primary" />
                                <span className="text-xs font-bold tracking-[0.16em] text-[#173B70]">
                                    {currentSlide.tag}
                                </span>
                            </motion.div>

                            {/* HEADLINE */}
                            <motion.h1
                                variants={itemVariants}
                                className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#173B70] sm:text-5xl lg:text-6xl xl:text-[68px]"
                            >
                                {currentSlide.title}
                                <br />
                                <span className="text-[#D94670]">
                                    {currentSlide.highlight}
                                </span>
                            </motion.h1>

                            {/* DESCRIPTION */}
                            <motion.p
                                variants={itemVariants}
                                className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg"
                            >
                                {currentSlide.description}
                            </motion.p>

                            {/* CTA BUTTONS */}
                            <motion.div
                                variants={itemVariants}
                                className="mt-8 flex flex-wrap items-center gap-4"
                            >
                                <Link
                                    href="/contact"
                                    className="group inline-flex items-center gap-3 rounded-full bg-[#D94670] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#D94670]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#173B70] hover:shadow-[#173B70]/20"
                                >
                                    Get a Free Quote
                                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </Link>

                                <Link
                                    href="/services"
                                    className="group inline-flex items-center gap-2 rounded-full border border-[#173B70]/20 bg-white px-7 py-4 text-sm font-bold text-[#173B70] transition-all duration-300 hover:border-[#D94670] hover:text-[#D94670]"
                                >
                                    Explore Our Services
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </motion.div>

                            {/* FEATURES */}
                            <motion.div
                                variants={itemVariants}
                                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#173B70]/10 pt-6"
                            >
                                {currentSlide.features.map((feature) => (
                                    <div
                                        key={feature}
                                        className="flex items-center gap-2 text-xs font-semibold text-[#173B70] sm:text-sm"
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                        {feature}
                                    </div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* RIGHT IMAGE */}
                <div className="relative order-1 lg:order-2">
                    <div className="relative mx-auto aspect-[4/3] w-full max-w-[600px] overflow-hidden rounded-[32px] bg-[#173B70] shadow-2xl shadow-[#173B70]/15">

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentSlide.image}
                                initial={{ opacity: 0, scale: 1.08 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.04 }}
                                transition={{ duration: 0.7 }}
                                className="absolute inset-0"
                            >
                                <img
                                    src={currentSlide.image}
                                    alt={currentSlide.imageAlt}
                                    className="h-full w-full object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/75 via-transparent to-[#102B50]/10" />
                            </motion.div>
                        </AnimatePresence>

                        {/* IMAGE LABEL */}
                        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                            <div className="flex items-center gap-3 text-white">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
                                    <ActiveIcon className="h-6 w-6" />
                                </div>

                                <div>
                                    <p className="text-xs font-medium text-white/70">
                                        HAWZIM SHIPPING & LOGISTICS
                                    </p>
                                    <p className="mt-1 text-lg font-bold">
                                        {currentSlide.tag}
                                    </p>
                                </div>
                            </div>

                            <span className="text-sm font-bold text-white/80">
                                {currentSlide.number}
                            </span>
                        </div>
                    </div>

                    {/* DECORATIVE CIRCLE */}
                    <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-28 w-28 rounded-full border-[18px] border-[#D94670]/10" />

                 
                </div>
            </div>

            {/* SLIDER CONTROLS */}
            <div className="relative mx-auto flex max-w-7xl items-center justify-between px-5 pb-8">

                {/* DOTS */}
                <div className="flex items-center gap-2">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.id}
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={activeSlide === index ? "true" : undefined}
                            className={`h-2.5 rounded-full transition-all duration-300 ${
                                activeSlide === index
                                    ? "w-9 bg-primary"
                                    : "w-2.5 bg-[#173B70]/20 hover:bg-[#D94670]/50"
                            }`}
                        />
                    ))}
                </div>

                {/* PREVIOUS / NEXT */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={prevSlide}
                        aria-label="Previous slide"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#173B70]/15 bg-white text-[#173B70] transition-all hover:border-primary hover:bg-primary hover:text-white"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>

                    <button
                        onClick={nextSlide}
                        aria-label="Next slide"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#173B70] text-white transition-all hover:bg-primary"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
