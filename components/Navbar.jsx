"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const Navbar = () => {
  const links = [
    { path: "/", name: "Home" },
    { path: "/about", name: "About" },
    { path: "/services", name: "Services" },
    { path: "/blogs", name: "Blogs" },
    { path: "/contact", name: "Contact" },
  ];

  const pathname = usePathname();

  return (
    <nav
      className="
        hidden md:flex
        items-center
        gap-1
        rounded-full
        border border-[#E9EAF0]
        bg-white
        p-1.5
        shadow-[0_5px_25px_rgba(23,59,112,0.07)]
      "
    >
      {links.map((link) => {
        const isActive = pathname === link.path;

        return (
          <Link
            href={link.path}
            key={link.path}
            className="
              relative
              rounded-full
              px-5 py-2.5
              text-sm
              font-semibold
              outline-none
              transition-colors
            "
          >
            {/* Active Rose Background */}
            {isActive && (
              <motion.div
                layoutId="hawzimActiveTab"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                }}
                className="
                  absolute
                  inset-0
                  rounded-full
                  bg-[#D94670]
                  shadow-[0_4px_12px_rgba(217,70,112,0.22)]
                "
              />
            )}

            {/* Navigation Text */}
            <motion.span
              animate={{
                color: isActive ? "#FFFFFF" : "#173B70",
              }}
              transition={{
                duration: 0.2,
              }}
              className="
                relative z-10
                block
                whitespace-nowrap
              "
            >
              {link.name}
            </motion.span>

            {/* Hover Effect */}
            {!isActive && (
              <motion.div
                className="
                  absolute
                  inset-0
                  rounded-full
                  bg-[#D94670]/[0.07]
                "
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
};

export default Navbar;