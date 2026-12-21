"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const PageLoader = () => {
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const loaderKey = "hawzim-loader-shown";
    const hasVisited = sessionStorage.getItem(loaderKey);

    if (!hasVisited) {
      sessionStorage.setItem(loaderKey, "true");
      setLoading(true);
    }

    setChecked(true);
  }, []);

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [loading]);

  if (!checked) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            overflow-hidden
            bg-[#FFFAFC]
          "
        >
          {/* Background Rose Glow */}
          <motion.div
            animate={{
              scale: [0.85, 1.2, 0.85],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              h-[420px] w-[420px]
              rounded-full
              bg-[#D94670]/15
              blur-[110px]
            "
          />

          {/* Navy Ambient Glow */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              h-[300px] w-[300px]
              rounded-full
              bg-[#173B70]/10
              blur-[100px]
            "
          />

          {/* Decorative Floating Cargo */}
          {[
            { left: "12%", top: "22%", delay: 0 },
            { left: "82%", top: "28%", delay: 0.7 },
            { left: "17%", top: "75%", delay: 1.1 },
            { left: "85%", top: "72%", delay: 0.4 },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{
                opacity: [0.15, 0.45, 0.15],
                y: [0, -12, 0],
              }}
              transition={{
                duration: 3,
                delay: item.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: item.left,
                top: item.top,
              }}
              className="
                absolute
                text-2xl
                text-[#173B70]/30
                select-none
              "
            >
              ▥
            </motion.div>
          ))}

          {/* Main Loader */}
          <div className="
            relative z-10
            flex flex-col
            items-center
          ">

            {/* Airplane Animation */}
            <div className="
              relative
              mb-7
              h-14
              w-64
              overflow-hidden
            ">
              {/* Flight Route */}
              <div className="
                absolute
                bottom-3
                left-0
                w-full
                border-t
                border-dashed
                border-[#D94670]/30
              " />

              {/* Moving Airplane */}
              <motion.div
                initial={{ x: -35, y: 10, opacity: 0 }}
                animate={{
                  x: [0, 210],
                  y: [8, -5, 8],
                  opacity: [0, 1, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-0
                  top-1
                  text-3xl
                  text-[#173B70]
                "
              >
                ✈
              </motion.div>

              {/* Flight Sparkles */}
              <motion.span
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.2, 0.5],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  right-4
                  top-1
                  text-[#D94670]
                "
              >
                ✦
              </motion.span>
            </div>

            {/* Logo and Rings */}
            <div className="relative flex items-center justify-center">

              {/* Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute
                  -inset-7
                  rounded-full
                  border
                  border-dashed
                  border-[#D94670]/40
                "
              />

              {/* Inner Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute
                  -inset-4
                  rounded-full
                  border
                  border-[#F2A9BF]/60
                  border-t-[#173B70]
                "
              />

              {/* Logo Card */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.7,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
    relative
    h-44 w-44
    overflow-hidden
    rounded-full
    sm:h-52 sm:w-52
  "
              >
                <motion.div
                  animate={{
                    scale: [1, 1.04, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-full w-full"
                >
                  <Image
                    src="/logo/hawzim-logo.png"
                    alt="HAWZIM Shipping and Logistics LLC"
                    width={500}
                    height={350}
                    priority
                    className="
        h-full
        w-full
        rounded-full
        object-cover
        object-center
      "
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Brand Name */}
            <div className="mt-11 overflow-hidden text-center">

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                  letterSpacing: "0.7em",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  letterSpacing: "0.3em",
                }}
                transition={{
                  duration: 1,
                  delay: 0.4,
                }}
                className="
                  text-sm
                  font-extrabold
                  text-[#173B70]
                  sm:text-base
                "
              >
                HAWZIM
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.7,
                }}
                className="
                  mt-2
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-[#D94670]
                  sm:text-[10px]
                "
              >
                SHIPPING AND LOGISTICS LLC
              </motion.p>

            </div>

            {/* Shipping Modes */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.9,
              }}
              className="
                mt-7
                flex
                items-center
                gap-5
                rounded-full
                border border-[#F5DCE5]
                bg-white/80
                px-5 py-3
                shadow-sm
              "
            >
              {[
                { icon: "✈", label: "AIR" },
                { icon: "⚓", label: "SEA" },
                { icon: "🚚", label: "ROAD" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  animate={{
                    y: [0, -3, 0],
                    opacity: [0.65, 1, 0.65],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: index * 0.25,
                    repeat: Infinity,
                  }}
                  className="
                    flex
                    flex-col
                    items-center
                    gap-1
                  "
                >
                  <span className="text-lg text-[#173B70]">
                    {item.icon}
                  </span>

                  <span className="
                    text-[8px]
                    font-bold
                    tracking-[0.15em]
                    text-[#64748B]
                  ">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Loading Text */}
            <motion.p
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
              className="
                mt-7
                text-[10px]
                font-semibold
                tracking-[0.18em]
                text-[#173B70]
                sm:text-xs
              "
            >
              PREPARING YOUR SHIPMENT JOURNEY
            </motion.p>

            {/* Progress Bar */}
            <div className="
              mt-4
              h-[3px]
              w-48
              overflow-hidden
              rounded-full
              bg-[#F5DCE5]
            ">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 2.8,
                  ease: "easeInOut",
                }}
                className="
                  h-full
                  rounded-full
                  bg-gradient-to-r
                  from-[#173B70]
                  to-[#D94670]
                "
              />
            </div>

          </div>

          {/* Bottom Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1,
              duration: 0.8,
            }}
            className="
              absolute
              bottom-7
              text-center
            "
          >
            <p className="
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#94A3B8]
            ">
              Connecting Trade · Delivering Trust
            </p>

            <p className="
              mt-2
              text-[8px]
              tracking-wider
              text-[#D94670]
            ">
              DUBAI, UNITED ARAB EMIRATES
            </p>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;