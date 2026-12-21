"use client";

import React from "react";
import {
    Sheet,
    SheetContent,
    SheetTitle,
    SheetTrigger,
} from "./ui/sheet";
import { AlignJustify } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const MobileNavbar = () => {
    const Links = [
        { path: "/", name: "Home" },
        { path: "/about", name: "About" },
        { path: "/services", name: "Services" },
        { path: "/blogs", name: "Blogs" },
        { path: "/contact", name: "Contact" },
    ];

    const path = usePathname();

    return (
        <Sheet>
            {/* MOBILE MENU BUTTON */}
            <SheetTrigger
                className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full
                    text-[#173B70]
                    transition-all duration-300
                    hover:bg-[#FFF0F4]
                    hover:text-primary
                    md:hidden
                "
                aria-label="Open navigation menu"
            >
                <AlignJustify className="h-6 w-6" />
            </SheetTrigger>

            {/* MOBILE SHEET */}
            <SheetContent
                side="right"
                className="
                    w-[300px] max-w-[85vw]
                    border-l border-[#F2DCE3]
                    bg-white
                    p-0
                "
            >
                <SheetTitle className="sr-only">
                    HAWZIM Mobile Navigation
                </SheetTitle>

                <div className="flex h-full flex-col items-center">

                    {/* LOGO */}
                    <div className="mt-8 flex w-full justify-center">
                        <Logo />
                    </div>

                    {/* NAVIGATION */}
                    <nav className="mt-12 flex w-full flex-col items-center gap-3">
                        {Links.map((link) => {
                            const isActive = link.path === path;

                            return (
                                <Link
                                    href={link.path}
                                    key={link.path}
                                    className="
                                        relative inline-flex
                                        w-[80%] items-center
                                        justify-center
                                        rounded-full
                                        px-6 py-3
                                        text-base font-medium
                                        transition-colors duration-300
                                        hover:bg-[#FFF0F4]
                                    "
                                >
                                    {/* ACTIVE BACKGROUND */}
                                    {isActive && (
                                        <motion.span
                                            layoutId="hawzimMobileActive"
                                            className="
                                                absolute inset-0
                                                rounded-full
                                                bg-[#FFF0F4]
                                                border border-[#F5D5DF]
                                            "
                                            transition={{
                                                type: "spring",
                                                stiffness: 400,
                                                damping: 30,
                                            }}
                                        />
                                    )}

                                    {/* NAV TEXT */}
                                    <motion.span
                                        animate={{
                                            color: isActive
                                                ? "#D94670"
                                                : "#173B70",
                                            scale: isActive ? 1.03 : 1,
                                        }}
                                        transition={{
                                            duration: 0.2,
                                            ease: "easeOut",
                                        }}
                                        className="relative z-10 whitespace-nowrap"
                                    >
                                        {link.name}
                                    </motion.span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* BOTTOM CTA */}
                    <div className="mt-auto mb-8 w-[85%]">
                        <Link
                            href="/contact"
                            className="
                                flex w-full items-center
                                justify-center rounded-full
                                bg-[#D94670]
                                px-5 py-3
                                text-sm font-semibold
                                text-white
                                shadow-md
                                shadow-[#D94670]/20
                                transition-all duration-300
                                hover:bg-[#173B70]
                            "
                        >
                            Get a Free Quote
                        </Link>

                        <p className="mt-4 text-center text-xs text-gray-400">
                            Your Cargo, Our Commitment.
                        </p>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default MobileNavbar;