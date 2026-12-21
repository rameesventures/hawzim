
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
    Users,
    CalendarDays,
    HeartHandshake,
    Star,
    ArrowUpRight
} from "lucide-react";

const stats = [
    {
        value: 100,
        suffix: "+",
        label: "HAPPY CLIENTS",
        description: "Building lasting business relationships.",
        icon: Users,
        featured: true,
        decimals: 0,
    },
    {
        value: 5,
        suffix: "+",
        label: "YEARS OF EXPERIENCE",
        description: "Knowledge that supports every shipment.",
        icon: CalendarDays,
        featured: false,
        decimals: 0,
    },
    {
        value: 100,
        suffix: "%",
        label: "CLIENT FOCUSED",
        description: "Your cargo needs are our priority.",
        icon: HeartHandshake,
        featured: false,
        decimals: 0,
    },
    {
        value: 5,
        suffix: "★",
        label: "CLIENT RATING",
        description: "Committed to a positive client experience.",
        icon: Star,
        featured: false,
        decimals: 1,
    },
];

/* =========================
   COUNT UP
========================= */

function CountUp({ value, active }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let frameId;
        let startTime;

        if (!active) {
            setCount(0);
            return;
        }

        const duration = 1800;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 4);

            setCount(Math.round(value * eased));

            if (progress < 1) {
                frameId = requestAnimationFrame(animate);
            } else {
                setCount(value);
            }
        };

        frameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frameId);
    }, [active, value]);

    return <>{count}</>;
}

/* =========================
   STATS SECTION
========================= */

export default function StatsSection() {
    const sectionRef = useRef(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setStarted(entry.isIntersecting);
            },
            {
                threshold: 0.2,
                rootMargin: "0px 0px -80px 0px",
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="
                relative isolate
                overflow-hidden
                bg-white
                px-4 py-16
                text-[#173B70]
                sm:px-6 sm:py-20
                lg:px-8 lg:py-24
            "
        >

            {/* BACKGROUND DECORATION */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute -right-32 top-0 -z-10
                    h-80 w-80
                    rounded-full
                    bg-[#D94670]/10
                    blur-[120px]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute -bottom-32 -left-20 -z-10
                    h-80 w-80
                    rounded-full
                    bg-[#173B70]/10
                    blur-[120px]
                "
            />

            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADING */}

                <div
                    className="
                        mb-10 flex flex-col gap-5
                        md:mb-14
                        md:flex-row md:items-end md:justify-between
                    "
                >
                    <div>

                        <div className="mb-4 flex items-center gap-3">
                            <span className="h-px w-8 bg-[#D94670]" />

                            <span className="
                                text-[10px] font-semibold
                                uppercase tracking-[0.3em]
                                text-[#D94670]
                                sm:text-xs
                            ">
                                Our Logistics Capabilities
                            </span>
                        </div>

                        <h2 className="
                            max-w-2xl
                            text-3xl font-bold
                            leading-tight tracking-tight
                            text-[#173B70]
                            sm:text-4xl lg:text-5xl
                        ">
                            Moving cargo with clarity,

                            <span className="
                                block italic font-semibold
                                text-[#D94670]
                            ">
                                across every connection.
                            </span>
                        </h2>

                    </div>

                    <p className="
                        max-w-sm text-sm
                        leading-7 text-slate-500
                    ">
                        From air, sea and road freight to import and export
                        coordination, HAWZIM helps businesses plan their
                        cargo movement with clarity.
                    </p>
                </div>

                {/* STATS CARDS */}

                <div className="
                    grid grid-cols-1 gap-4
                    sm:grid-cols-2
                    xl:grid-cols-4
                ">

                    {stats.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className={`
                                    group relative
                                    min-h-[225px]
                                    overflow-hidden
                                    rounded-2xl
                                    border p-6
                                    transition-all duration-500
                                    hover:-translate-y-1
                                    sm:p-7

                                    ${
                                        stat.featured
                                            ? `
                                                border-[#F0C7D3]
                                                bg-[#FFF5F8]
                                                shadow-[0_12px_40px_rgba(217,70,112,0.08)]
                                            `
                                            : `
                                                border-[#E2E9F1]
                                                bg-white
                                                hover:border-[#F0C7D3]
                                                hover:bg-[#FFFAFC]
                                                hover:shadow-[0_12px_35px_rgba(23,59,112,0.07)]
                                            `
                                    }
                                `}
                            >

                                {/* DECORATIVE NUMBER */}

                                <span className="
                                    pointer-events-none
                                    absolute -right-2 -top-7
                                    text-[115px] font-bold
                                    leading-none
                                    text-[#173B70]/[0.035]
                                    transition-colors duration-500
                                    group-hover:text-[#D94670]/[0.08]
                                ">
                                    0{index + 1}
                                </span>

                                {/* ICON + ARROW */}

                                <div className="
                                    relative flex items-start
                                    justify-between
                                ">

                                    <div className={`
                                        flex h-11 w-11
                                        items-center justify-center
                                        rounded-xl border
                                        transition-all duration-300

                                        ${
                                            stat.featured
                                                ? `
                                                    border-[#F0C7D3]
                                                    bg-[#FCE5EC]
                                                    text-primary
                                                `
                                                : `
                                                    border-[#E2E9F1]
                                                    bg-[#F5F8FC]
                                                    text-[#173B70]
                                                    group-hover:border-[#F0C7D3]
                                                    group-hover:bg-[#FFF0F4]
                                                    group-hover:text-primary
                                                `
                                        }
                                    `}>
                                        <Icon
                                            className="h-5 w-5"
                                            strokeWidth={1.6}
                                        />
                                    </div>

                                    <ArrowUpRight className="
                                        h-5 w-5
                                        text-[#173B70]/30
                                        transition-all duration-300
                                        group-hover:-translate-y-1
                                        group-hover:translate-x-1
                                        group-hover:text-primary
                                    " />
                                </div>

                                {/* STAT CONTENT */}

                                <div className="relative mt-8">

                                    <p className="
                                        text-5xl font-bold
                                        tracking-tight
                                        text-[#173B70]
                                        sm:text-6xl
                                    ">
                                        <CountUp
                                            value={stat.value}
                                            active={started}
                                        />

                                        <span className="text-[#D94670]">
                                            {stat.suffix}
                                        </span>
                                    </p>

                                    <p className="
                                        mt-4 text-[10px]
                                        font-bold uppercase
                                        tracking-[0.2em]
                                        text-[#D94670]
                                        sm:text-[11px]
                                    ">
                                        {stat.label}
                                    </p>

                                    <p className="
                                        mt-2 text-xs
                                        leading-5 text-slate-500
                                        sm:text-sm
                                    ">
                                        {stat.description}
                                    </p>

                                </div>

                                {/* BOTTOM ACCENT */}

                                <div className="
                                    absolute bottom-0 left-0
                                    h-0.5 w-0
                                    bg-[#D94670]
                                    transition-all duration-500
                                    group-hover:w-full
                                " />

                            </div>
                        );
                    })}

                </div>

                {/* BOTTOM NOTE */}

                <div className="
                    mt-8 flex flex-col gap-3
                    border-t border-[#E2E9F1]
                    pt-6
                    sm:flex-row sm:items-center
                    sm:justify-between
                ">

                    <p className="text-xs text-slate-500">
                        Air. Sea. Road. Your cargo, coordinated.
                    </p>

                    <div className="
                        flex items-center gap-2
                        text-[10px] font-semibold
                        uppercase tracking-[0.2em]
                        text-[#173B70]
                    ">
                        <span className="
                            h-1.5 w-1.5 rounded-full
                            bg-primary
                        " />

                        HAWZIM SHIPPING & LOGISTICS
                    </div>

                </div>

            </div>
        </section>
    );
}
