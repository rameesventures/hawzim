
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    Clock3,
    BookOpen,
    Ship,
    Plane,
    Truck,
    Globe2,
    X,
    CalendarDays,
    CheckCircle2,
    Package,
    FileText,
    MessageCircle,
    ChevronRight,
} from "lucide-react";

const NAVY = "#173B70";
const ROSE = "#D94670";

const blogs = [
    {
        id: 1,
        category: "SHIPPING GUIDE",
        title: "Air Freight vs Sea Freight: Which Is Right for Your Business?",
        description:
            "Explore the differences between air and sea freight and understand the factors to consider when planning your international shipments.",
        image: "/hero/air-freight.jpg",
        icon: Plane,
        readTime: "5 min read",
        featured: true,
        intro:
            "Choosing the right freight method is an important part of planning an international shipment. Air freight and sea freight serve different cargo requirements, and the right option depends on your shipment priorities, budget, cargo type and destination.",
        sections: [
            {
                heading: "Understanding Air Freight",
                paragraphs: [
                    "Air freight involves transporting cargo by aircraft. It is commonly considered when shipment schedules are important, when goods need to reach their destination within a shorter transit window, or when the cargo is suitable for air transportation.",
                    "Businesses should consider cargo dimensions, chargeable weight, destination airport, airline schedules and any applicable restrictions before arranging an air shipment.",
                ],
            },
            {
                heading: "Understanding Sea Freight",
                paragraphs: [
                    "Sea freight moves cargo by vessel between ports. It is often considered for larger shipments, containerised cargo and businesses planning their inventory movement in advance.",
                    "Depending on the shipment, businesses may consider Full Container Load (FCL) or Less than Container Load (LCL) options. Port schedules, container availability, destination charges and cargo handling requirements should be reviewed.",
                ],
            },
            {
                heading: "How to Choose the Right Option",
                paragraphs: [
                    "Start by identifying your delivery requirements, cargo details, shipment volume and available budget. Then compare the available routes and carrier schedules.",
                    "A freight forwarding discussion can help you understand the available options and the information needed to plan your shipment.",
                ],
            },
        ],
        takeaways: [
            "Consider air freight when shipment timing is a priority.",
            "Consider sea freight for suitable larger or containerised shipments.",
            "Compare the complete shipping cost, not just the freight rate.",
            "Check route availability, schedules and cargo requirements.",
        ],
        conclusion:
            "There is no single freight option that suits every business. The right choice depends on the shipment itself. HAWZIM can help coordinate air and sea freight enquiries from Dubai based on your cargo and destination details.",
        tags: ["Air Freight", "Sea Freight", "Shipping Guide"],
    },
    {
        id: 2,
        category: "LOGISTICS INSIGHTS",
        title: "Understanding the Basics of International Freight Forwarding",
        description:
            "Learn how freight forwarding coordinates cargo movement between origin and destination through different transport modes.",
        image: "/hero/international.jpg",
        icon: Globe2,
        readTime: "4 min read",
        intro:
            "International freight forwarding involves coordinating the movement of goods from one location to another across borders. It brings together transport planning, shipment information, documentation coordination and communication between the parties involved.",
        sections: [
            {
                heading: "What Does a Freight Forwarder Do?",
                paragraphs: [
                    "A freight forwarder helps coordinate the transportation of cargo between the shipper and the destination. Depending on the shipment, this may involve air, sea or road transport arrangements.",
                    "The forwarding process may also involve coordinating with carriers, transport providers, warehouses and other service partners.",
                ],
            },
            {
                heading: "Common Freight Transport Options",
                paragraphs: [
                    "Air freight is one option for cargo transported by aircraft. Sea freight is used for cargo moving by vessel, including containerised shipments. Road freight supports domestic and cross-border transportation where routes are available.",
                    "Some shipments may require more than one transport mode. These arrangements are generally planned according to the origin, destination, cargo and available services.",
                ],
            },
            {
                heading: "Why Shipment Information Matters",
                paragraphs: [
                    "Accurate cargo information helps the forwarding team understand the shipment requirements. Details such as cargo description, dimensions, weight, collection location and delivery destination are useful when requesting a quotation.",
                    "Required documents and handling conditions may differ depending on the goods, origin, destination and applicable regulations.",
                ],
            },
        ],
        takeaways: [
            "Freight forwarding coordinates cargo transportation.",
            "Air, sea and road are common transport options.",
            "Accurate shipment details support better planning.",
            "Documentation and route requirements should be checked.",
        ],
        conclusion:
            "Good freight coordination begins with clear shipment information and communication. HAWZIM Shipping & Logistics LLC supports freight forwarding enquiries from Dubai for businesses planning import and export shipments.",
        tags: ["Freight Forwarding", "International Shipping", "Logistics"],
    },
    {
        id: 3,
        category: "SEA FREIGHT",
        title: "FCL vs LCL Shipping: Understanding Your Container Options",
        description:
            "Discover the basic differences between full container load and less than container load shipping for your cargo requirements.",
        image: "/hero/sea-freight.jpg",
        icon: Ship,
        readTime: "5 min read",
        intro:
            "When arranging sea freight, businesses may come across two common terms: Full Container Load (FCL) and Less than Container Load (LCL). Understanding the difference can help you discuss suitable shipping arrangements for your cargo.",
        sections: [
            {
                heading: "What Is FCL Shipping?",
                paragraphs: [
                    "FCL stands for Full Container Load. In this arrangement, a shipment uses an entire shipping container allocated to that shipment.",
                    "FCL may be considered when cargo volume is suitable for a dedicated container. Container size, cargo dimensions, weight limits and route availability need to be reviewed.",
                ],
            },
            {
                heading: "What Is LCL Shipping?",
                paragraphs: [
                    "LCL stands for Less than Container Load. It allows cargo from different shippers to share container space, subject to consolidation arrangements.",
                    "LCL may be considered when a shipment does not require an entire container. Consolidation schedules, handling and destination processes should be considered when planning.",
                ],
            },
            {
                heading: "Which Option Should You Consider?",
                paragraphs: [
                    "The choice depends on cargo volume, dimensions, shipment frequency, origin and destination. The total cost should include relevant handling and destination charges where applicable.",
                    "Ask for a comparison based on your actual cargo details instead of choosing only by the initial freight rate.",
                ],
            },
        ],
        takeaways: [
            "FCL uses an entire container for a shipment.",
            "LCL combines cargo from multiple shippers.",
            "Cargo volume and dimensions matter.",
            "Compare handling, origin and destination charges.",
        ],
        conclusion:
            "FCL and LCL each serve different shipping needs. Sharing your cargo dimensions, weight and destination helps the forwarding team discuss suitable options.",
        tags: ["FCL", "LCL", "Ocean Freight"],
    },
    {
        id: 4,
        category: "IMPORT & EXPORT",
        title: "Important Documents to Prepare for International Shipping",
        description:
            "Get familiar with commonly required shipping documents and why accurate documentation matters for cargo movement.",
        image: "/hero/import-export.jpg",
        icon: BookOpen,
        readTime: "6 min read",
        intro:
            "Shipping documentation is an important part of international cargo movement. The documents required for a shipment depend on the goods, origin, destination, transport mode and applicable customs regulations.",
        sections: [
            {
                heading: "Commercial Invoice",
                paragraphs: [
                    "A commercial invoice generally provides details about the seller, buyer, goods, quantities and declared values. It is commonly used as part of the documentation for international trade and customs processes.",
                ],
            },
            {
                heading: "Packing List",
                paragraphs: [
                    "A packing list describes how goods are packed. It may include package count, item descriptions, dimensions and gross or net weights.",
                    "Clear packing details can help parties involved in cargo handling understand the shipment.",
                ],
            },
            {
                heading: "Transport Documents",
                paragraphs: [
                    "Depending on the transport mode, a shipment may require an Air Waybill or a Bill of Lading. These documents provide shipment and transport information.",
                    "Other permits, certificates or declarations may be required depending on the cargo and applicable regulations.",
                ],
            },
            {
                heading: "Check Requirements Before Shipping",
                paragraphs: [
                    "Before dispatch, confirm the document requirements for the specific goods and destination. Product restrictions, customs rules and additional approvals may apply.",
                    "Names, quantities, cargo descriptions and other shipment details should be checked for consistency across documents.",
                ],
            },
        ],
        takeaways: [
            "Prepare accurate commercial invoice details.",
            "Check package quantities and weights in the packing list.",
            "Confirm the applicable transport document.",
            "Verify additional permits and certificates where required.",
        ],
        conclusion:
            "Preparing documents carefully can support a smoother coordination process. HAWZIM can assist with shipping documentation coordination and help identify information needed for your freight enquiry.",
        tags: ["Import", "Export", "Documentation"],
    },
    {
        id: 5,
        category: "ROAD FREIGHT",
        title: "The Role of Road Freight in UAE and GCC Logistics",
        description:
            "Understand how road transportation supports regional cargo movement and connects businesses across markets.",
        image: "/hero/road-freight.jpg",
        icon: Truck,
        readTime: "4 min read",
        intro:
            "Road freight plays an important role in regional cargo transportation. For businesses moving goods within the UAE or between GCC markets, road transport may be one of the options to consider, depending on the route and shipment requirements.",
        sections: [
            {
                heading: "How Road Freight Supports Businesses",
                paragraphs: [
                    "Road transportation can connect warehouses, distribution centres, ports, airports and business locations. It may also form one part of a multimodal shipment involving sea or air freight.",
                    "The suitability of a road freight arrangement depends on the collection and delivery locations, cargo type, vehicle requirements and route availability.",
                ],
            },
            {
                heading: "Planning a Regional Shipment",
                paragraphs: [
                    "When planning road transportation, businesses should provide accurate pickup and delivery addresses, cargo dimensions, weight and a clear description of the goods.",
                    "Cross-border movements may require customs documentation, permits or other approvals depending on the cargo and countries involved.",
                ],
            },
            {
                heading: "What to Confirm Before Booking",
                paragraphs: [
                    "Confirm the available route, vehicle suitability, loading and unloading arrangements, documentation requirements and expected schedule with the service provider.",
                    "Special handling requirements, restricted goods and border procedures should also be considered before the shipment is arranged.",
                ],
            },
        ],
        takeaways: [
            "Road freight connects regional business locations.",
            "Confirm route and vehicle availability.",
            "Share accurate cargo and delivery details.",
            "Check cross-border documentation requirements.",
        ],
        conclusion:
            "A well-planned road shipment starts with clear cargo and route information. HAWZIM supports road freight enquiries for UAE and regional requirements, subject to route availability.",
        tags: ["Road Transport", "UAE Logistics", "GCC"],
    },
];

function BlogPopup({ blog, onClose }) {
    const Icon = blog.icon;

    useEffect(() => {
        if (!blog) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleEscape = (event) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [blog, onClose]);

    if (!blog) return null;

    return (
        <AnimatePresence>
            <motion.div
                key="blog-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={(event) => {
                    if (event.target === event.currentTarget) onClose();
                }}
                className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#07182E]/75 p-0 backdrop-blur-sm sm:p-5 lg:p-8"
                role="presentation"
            >
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="blog-popup-title"
                    initial={{ opacity: 0, y: 35, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 25, scale: 0.97 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="relative flex h-full w-full max-w-6xl flex-col overflow-hidden bg-white shadow-2xl sm:h-[92vh] sm:rounded-3xl"
                >
                    {/* POPUP TOP BAR */}
                    <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-5 py-4 sm:px-7">
                        <Link
                            href="/"
                            onClick={onClose}
                            className="text-sm font-extrabold tracking-[0.12em]"
                            style={{ color: NAVY }}
                        >
                            HAWZIM
                            <span style={{ color: ROSE }}>.</span>
                            <span className="ml-2 hidden text-[10px] font-medium tracking-normal text-gray-400 sm:inline">
                                SHIPPING & LOGISTICS LLC
                            </span>
                        </Link>

                        <button
                            onClick={onClose}
                            aria-label="Close article"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#D94670] hover:text-white"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* SCROLLABLE POPUP BODY */}
                    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                        {/* ARTICLE HERO IMAGE */}
                        <div className="relative h-[230px] w-full overflow-hidden sm:h-[340px] lg:h-[390px]">
                            <Image
                                src={blog.image}
                                alt={blog.title}
                                fill
                                priority
                                sizes="100vw"
                                className="object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2343]/90 via-[#0A2343]/20 to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:px-14 lg:pb-11">
                                <span
                                    className="inline-flex rounded-full px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-white"
                                    style={{ backgroundColor: ROSE }}
                                >
                                    {blog.category}
                                </span>

                                <h2
                                    id="blog-popup-title"
                                    className="mt-5 max-w-4xl text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl"
                                >
                                    {blog.title}
                                </h2>

                                <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-medium text-white/80">
                                    <span className="flex items-center gap-2">
                                        <BookOpen className="h-4 w-4" />
                                        HAWZIM Insights
                                    </span>

                                    <span className="flex items-center gap-2">
                                        <Clock3 className="h-4 w-4" />
                                        {blog.readTime}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* ARTICLE CONTENT + SIDEBAR */}
                        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-14 lg:px-12">

                            {/* MAIN ARTICLE */}
                            <article className="min-w-0">

                                {/* INTRO */}
                                <div className="border-b border-gray-100 pb-8">
                                    <div className="mb-4 flex items-center gap-2">
                                        <span
                                            className="h-1 w-8 rounded-full"
                                            style={{ backgroundColor: ROSE }}
                                        />

                                        <span
                                            className="text-[10px] font-bold uppercase tracking-[0.2em]"
                                            style={{ color: ROSE }}
                                        >
                                            Article Overview
                                        </span>
                                    </div>

                                    <p className="text-base leading-8 text-gray-600 sm:text-[17px]">
                                        {blog.intro}
                                    </p>
                                </div>

                                {/* ARTICLE SECTIONS */}
                                <div className="space-y-9 py-9">
                                    {blog.sections.map((section, index) => (
                                        <section key={section.heading}>
                                            <div className="mb-4 flex items-start gap-4">
                                                <span
                                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
                                                    style={{
                                                        backgroundColor: `${ROSE}14`,
                                                        color: ROSE,
                                                    }}
                                                >
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <h3
                                                    className="pt-1 text-xl font-bold leading-snug sm:text-2xl"
                                                    style={{ color: NAVY }}
                                                >
                                                    {section.heading}
                                                </h3>
                                            </div>

                                            <div className="space-y-4 pl-0 sm:pl-[52px]">
                                                {section.paragraphs.map((paragraph, pIndex) => (
                                                    <p
                                                        key={pIndex}
                                                        className="text-sm leading-8 text-gray-600 sm:text-[15px]"
                                                    >
                                                        {paragraph}
                                                    </p>
                                                ))}
                                            </div>
                                        </section>
                                    ))}
                                </div>

                                {/* KEY TAKEAWAYS */}
                                <div
                                    className="rounded-2xl p-6 sm:p-8"
                                    style={{ backgroundColor: "#F4F6FA" }}
                                >
                                    <div className="mb-6 flex items-center gap-3">
                                        <div
                                            className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                                            style={{ backgroundColor: NAVY }}
                                        >
                                            <CheckCircle2 className="h-5 w-5" />
                                        </div>

                                        <h3
                                            className="text-lg font-bold"
                                            style={{ color: NAVY }}
                                        >
                                            Key Takeaways
                                        </h3>
                                    </div>

                                    <div className="space-y-4">
                                        {blog.takeaways.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex items-start gap-3"
                                            >
                                                <CheckCircle2
                                                    className="mt-0.5 h-4 w-4 shrink-0"
                                                    style={{ color: ROSE }}
                                                />

                                                <p className="text-sm leading-6 text-gray-600">
                                                    {item}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* CONCLUSION */}
                                <div className="mt-9 border-l-4 py-2 pl-5" style={{ borderColor: ROSE }}>
                                    <span
                                        className="text-[10px] font-bold uppercase tracking-[0.2em]"
                                        style={{ color: ROSE }}
                                    >
                                        Final Thoughts
                                    </span>

                                    <p className="mt-3 text-sm leading-8 text-gray-600">
                                        {blog.conclusion}
                                    </p>
                                </div>

                                {/* TAGS */}
                                <div className="mt-9 border-t border-gray-100 pt-6">
                                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                                        Article Topics
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {blog.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full border border-gray-200 px-4 py-2 text-xs font-medium text-gray-500"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </article>

                            {/* SIDEBAR */}
                            <aside className="space-y-5 lg:sticky lg:top-5 lg:self-start">

                                {/* ARTICLE INFORMATION */}
                                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_8px_30px_rgba(23,59,112,0.05)]">
                                    <h3
                                        className="text-base font-bold"
                                        style={{ color: NAVY }}
                                    >
                                        Article Information
                                    </h3>

                                    <div className="mt-5 space-y-5">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="flex h-10 w-10 items-center justify-center rounded-xl"
                                                style={{
                                                    backgroundColor: `${ROSE}12`,
                                                    color: ROSE,
                                                }}
                                            >
                                                <Clock3 className="h-5 w-5" />
                                            </div>

                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-gray-400">
                                                    Reading Time
                                                </p>
                                                <p className="mt-1 text-sm font-semibold text-gray-700">
                                                    {blog.readTime}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div
                                                className="flex h-10 w-10 items-center justify-center rounded-xl"
                                                style={{
                                                    backgroundColor: `${ROSE}12`,
                                                    color: ROSE,
                                                }}
                                            >
                                                <BookOpen className="h-5 w-5" />
                                            </div>

                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-gray-400">
                                                    Article Category
                                                </p>
                                                <p className="mt-1 text-sm font-semibold text-gray-700">
                                                    {blog.category}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div
                                                className="flex h-10 w-10 items-center justify-center rounded-xl"
                                                style={{
                                                    backgroundColor: `${ROSE}12`,
                                                    color: ROSE,
                                                }}
                                            >
                                                <Package className="h-5 w-5" />
                                            </div>

                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-gray-400">
                                                    Published By
                                                </p>
                                                <p className="mt-1 text-sm font-semibold text-gray-700">
                                                    HAWZIM Team
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* ENQUIRY CARD */}
                                <div
                                    className="relative overflow-hidden rounded-2xl p-6 text-white"
                                    style={{ backgroundColor: NAVY }}
                                >
                                    <div
                                        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full"
                                        style={{ backgroundColor: `${ROSE}25` }}
                                    />

                                    <div className="relative">
                                        <div
                                            className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl"
                                            style={{ backgroundColor: ROSE }}
                                        >
                                            <MessageCircle className="h-5 w-5" />
                                        </div>

                                        <h3 className="text-xl font-bold leading-snug">
                                            Need Help With Your Shipment?
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-white/70">
                                            Talk to our team about your air,
                                            sea or road freight requirements.
                                        </p>

                                        <Link
                                            href="/contact"
                                            onClick={onClose}
                                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                                            style={{ backgroundColor: ROSE }}
                                        >
                                            Get a Free Quote
                                            <ArrowUpRight className="h-4 w-4" />
                                        </Link>

                                        <a
                                            href="https://wa.me/971545482834"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                                        >
                                            <MessageCircle className="h-4 w-4" />
                                            WhatsApp Us
                                        </a>
                                    </div>
                                </div>

                                {/* BRAND NOTE */}
                                <div className="rounded-2xl border border-gray-100 bg-[#F7F8FA] p-5">
                                    <p
                                        className="text-xs font-bold uppercase tracking-[0.16em]"
                                        style={{ color: ROSE }}
                                    >
                                        HAWZIM Shipping & Logistics
                                    </p>

                                    <p className="mt-3 text-sm leading-7 text-gray-500">
                                        Your Cargo, Our Commitment.
                                    </p>
                                </div>
                            </aside>
                        </div>
                    </div>

                    {/* POPUP FOOTER */}
                    <div className="flex shrink-0 items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-4 sm:px-7">
                        <p className="hidden text-xs text-gray-400 sm:block">
                            HAWZIM Shipping & Logistics LLC · Dubai, UAE
                        </p>

                        <button
                            onClick={onClose}
                            className="ml-auto flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
                            style={{ backgroundColor: NAVY }}
                        >
                            Close Article
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

export default function BlogsSection() {
    const [selectedBlog, setSelectedBlog] = useState(null);

    const featuredBlog = blogs.find((blog) => blog.featured);
    const otherBlogs = blogs.filter((blog) => !blog.featured);

    return (
        <section className="relative overflow-hidden bg-[#F7F8FA] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

            {/* BACKGROUND DECORATION */}
            <div
                className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full blur-[120px]"
                style={{ backgroundColor: `${ROSE}12` }}
            />

            <div className="relative mx-auto max-w-7xl">

                {/* SECTION HEADER */}
                <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <div className="mb-4 flex items-center gap-3">
                            <span
                                className="h-px w-9"
                                style={{ backgroundColor: ROSE }}
                            />

                            <span
                                className="text-xs font-bold uppercase tracking-[0.25em]"
                                style={{ color: ROSE }}
                            >
                                HAWZIM Insights
                            </span>
                        </div>

                        <h2
                            className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
                            style={{ color: NAVY }}
                        >
                            Explore Our Latest
                            <span className="block" style={{ color: ROSE }}>
                                Logistics Insights.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                            Explore useful insights, shipping guides and
                            logistics knowledge to help you understand
                            international cargo movement.
                        </p>
                    </div>

                    <Link
                        href="/blogs"
                        className="group inline-flex w-fit items-center gap-3 rounded-full border-2 px-6 py-3 text-sm font-bold transition-all duration-300 hover:text-white"
                        style={{ borderColor: NAVY, color: NAVY }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = NAVY;
                            e.currentTarget.style.color = "#FFFFFF";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                            e.currentTarget.style.color = NAVY;
                        }}
                    >
                        View All Blogs
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* FEATURED BLOG */}
                <button
                    type="button"
                    onClick={() => setSelectedBlog(featuredBlog)}
                    className="group mb-8 grid w-full overflow-hidden rounded-[28px] bg-white text-left shadow-[0_10px_50px_rgba(23,59,112,0.07)] transition-all duration-500 hover:shadow-[0_20px_60px_rgba(23,59,112,0.13)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D94670]/30 lg:grid-cols-2"
                >
                    <div className="relative min-h-[280px] overflow-hidden sm:min-h-[380px]">
                        <Image
                            src={featuredBlog.image}
                            alt={featuredBlog.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#10294D]/70 via-transparent to-transparent" />

                        <span
                            className="absolute left-6 top-6 rounded-full px-4 py-2 text-[10px] font-bold tracking-[0.15em] text-white"
                            style={{ backgroundColor: ROSE }}
                        >
                            FEATURED ARTICLE
                        </span>

                        <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
                                <Plane className="h-5 w-5" />
                            </div>

                            <span className="text-xs font-semibold tracking-wider">
                                HAWZIM SHIPPING & LOGISTICS
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                        <span
                            className="mb-5 w-fit rounded-full px-4 py-2 text-[10px] font-bold tracking-[0.15em]"
                            style={{
                                backgroundColor: `${ROSE}12`,
                                color: ROSE,
                            }}
                        >
                            {featuredBlog.category}
                        </span>

                        <h3
                            className="text-2xl font-extrabold leading-snug transition-colors duration-300 group-hover:text-[#D94670] sm:text-3xl"
                            style={{ color: NAVY }}
                        >
                            {featuredBlog.title}
                        </h3>

                        <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
                            {featuredBlog.description}
                        </p>

                        <div className="mt-7 flex items-center gap-2 text-xs font-medium text-gray-400">
                            <Clock3 className="h-4 w-4" />
                            {featuredBlog.readTime}
                        </div>

                        <div
                            className="mt-8 flex items-center gap-3 text-sm font-bold"
                            style={{ color: ROSE }}
                        >
                            Read Full Article

                            <span
                                className="flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-2"
                                style={{ backgroundColor: `${ROSE}12` }}
                            >
                                <ArrowRight className="h-4 w-4" />
                            </span>
                        </div>
                    </div>
                </button>

                {/* OTHER BLOG CARDS */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {otherBlogs.map((blog, index) => {
                        const BlogIcon = blog.icon;

                        return (
                            <motion.button
                                type="button"
                                key={blog.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                onClick={() => setSelectedBlog(blog)}
                                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D94670]/30"
                            >
                                {/* CARD IMAGE */}
                                <div className="relative h-52 w-full shrink-0 overflow-hidden">
                                    <Image
                                        src={blog.image}
                                        alt={blog.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#10294D]/35 to-transparent" />

                                    <span
                                        className="absolute left-4 top-4 rounded-full px-3 py-2 text-[9px] font-bold tracking-wider text-white"
                                        style={{ backgroundColor: ROSE }}
                                    >
                                        {blog.category}
                                    </span>
                                </div>

                                {/* CARD CONTENT */}
                                <div className="flex w-full flex-1 flex-col p-5">
                                    <div className="mb-3 flex items-center gap-2">
                                        <BlogIcon
                                            className="h-4 w-4"
                                            style={{ color: ROSE }}
                                        />
                                        <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                            HAWZIM Insights
                                        </span>
                                    </div>

                                    <h3
                                        className="text-left text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-[#D94670]"
                                        style={{ color: NAVY }}
                                    >
                                        {blog.title}
                                    </h3>

                                    <p className="mt-3 flex-1 text-left text-xs leading-6 text-gray-500">
                                        {blog.description}
                                    </p>

                                    <div className="mt-5 flex w-full items-center justify-between border-t border-gray-100 pt-4">
                                        <span className="flex items-center gap-2 text-[11px] text-gray-400">
                                            <Clock3 className="h-3.5 w-3.5" />
                                            {blog.readTime}
                                        </span>

                                        <span
                                            className="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1"
                                            style={{
                                                backgroundColor: `${ROSE}12`,
                                                color: ROSE,
                                            }}
                                        >
                                            <ArrowUpRight className="h-4 w-4" />
                                        </span>
                                    </div>
                                </div>
                            </motion.button>
                        );
                    })}
                </div>

                {/* BOTTOM CTA */}
                <div
                    className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl px-6 py-8 text-center sm:px-10 md:flex-row md:text-left"
                    style={{ backgroundColor: NAVY }}
                >
                    <div>
                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                            Stay Informed. Ship Smarter.
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-white/70">
                            Explore practical shipping and logistics insights
                            from HAWZIM.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setSelectedBlog(featuredBlog)}
                        className="group inline-flex shrink-0 items-center gap-3 rounded-full px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1"
                        style={{ backgroundColor: ROSE }}
                    >
                        Read Featured Article
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                </div>
            </div>

            {/* BLOG DETAILS POPUP */}
            <AnimatePresence>
                {selectedBlog && (
                    <BlogPopup
                        key={selectedBlog.id}
                        blog={selectedBlog}
                        onClose={() => setSelectedBlog(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
