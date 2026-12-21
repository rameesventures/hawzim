
"use client";

import React from "react";
import Logo from "./Logo";
import Navbar from "./Navbar";
import Link from "next/link";
import { RiPhoneFill } from "react-icons/ri";
import { motion } from "framer-motion";
import MobileNavbar from "./MobileNavbar";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white shadow-sm">
            <div
                className="
                    mx-auto
                    flex w-full max-w-7xl
                    items-center
                    justify-between
                    gap-4
                    px-4 py-1
                    
                "
            >
                {/* LOGO */}
                <div className="shrink-0">
                    <Logo />
                </div>

                {/* DESKTOP NAVBAR */}
                <div className="hidden md:flex flex-1 justify-center">
                    <Navbar />
                </div>

                {/* DESKTOP ACTIONS */}
                <div className="hidden items-center gap-3 md:flex">

                    {/* PHONE BUTTON */}
                    <Link
                        href="tel:+971545482834"
                        className="
                            group
                            flex items-center gap-2
                            rounded-full
                            border border-[#E8D5DC]
                            bg-white
                            px-4 py-2.5
                            text-sm font-medium
                            text-[#173B70]
                            transition-all duration-300
                            hover:border-[#D94670]
                            hover:bg-[#FFF7F9]
                        "
                    >
                        <RiPhoneFill
                            className="
                                text-[17px]
                                text-[#D94670]
                                transition-transform duration-300
                                group-hover:rotate-12
                            "
                        />

                        <span className="whitespace-nowrap">
                            +971 54 548 2834
                        </span>
                    </Link>

                    {/* GET QUOTE BUTTON */}
                    <Link href="/contact">
                        <motion.div
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 20,
                            }}
                            className="
                                flex
                                items-center
                                rounded-full
                                bg-[#D94670]
                                px-5 
                                py-2.5
                                text-sm 
                                font-semibold
                                text-white
                                shadow-[0_6px_20px_rgba(217,70,112,0.18)]
                                transition-all duration-300
                                hover:bg-[#173B70]
                                hover:shadow-[0_8px_24px_rgba(23,59,112,0.20)]
                            "
                        >
                            Get a Free Quote
                        </motion.div>
                    </Link>
                </div>

                {/* MOBILE NAVBAR */}
                <div className="md:hidden">
                    <MobileNavbar />
                </div>
            </div>
        </header>
    );
};

export default Header;
