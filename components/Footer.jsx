
"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowUpRight,
  Heart,
  Ship,
  Plane,
  Truck,
  FileCheck,
  Globe2,
  Package,
} from "lucide-react";

import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  const [year, setYear] = useState(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const services = [
    { label: "Air Freight", href: "/services" },
    { label: "Sea Freight", href: "/services" },
    { label: "Road Freight", href: "/services" },
    { label: "Customs Support", href: "/services" },
    { label: "Import & Export", href: "/services" },
    { label: "International Forwarding", href: "/services" },
  ];

  const exploreLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="w-full bg-[#102B50] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">

        <div
          className="
            grid grid-cols-1
            gap-10
            sm:grid-cols-2
            lg:grid-cols-[1.5fr_1fr_1fr_1.25fr]
            lg:gap-12
          "
        >

          {/* Brand */}
          <div>

            <Link href="/" className="inline-flex items-center gap-3">

              {/* Brand Icon */}
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-xl
                  border border-[#D94670]/40
                  bg-[#D94670]/10
                  text-[#F28BA7]
                "
              >
                <Package className="h-6 w-6" />
              </div>

              <div>
                <span
                  className="
                    block
                    font-heading
                    text-xl font-semibold
                    tracking-wide
                    text-white
                  "
                >
                  HAWZIM
                </span>

                <span
                  className="
                    mt-0.5 block
                    text-[9px]
                    uppercase tracking-[0.20em]
                    text-white/55
                  "
                >
                  Shipping & Logistics LLC
                </span>
              </div>

            </Link>

            <p
              className="
                mt-5 max-w-sm
                text-sm leading-7
                text-white/60
              "
            >
              Your Cargo, Our Commitment. We support businesses
              with air, sea and road freight coordination,
              import and export logistics, and international
              freight forwarding from Dubai, UAE.
            </p>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">

              <div>
                <h3 className="font-heading text-2xl text-[#F28BA7]">
                  Air · Sea · Road
                </h3>

                <p
                  className="
                    mt-1
                    text-[10px]
                    uppercase tracking-[0.12em]
                    text-white/45
                  "
                >
                  Freight Solutions
                </p>
              </div>

              <div>
                <h3 className="font-heading text-2xl text-[#F28BA7]">
                  UAE Based
                </h3>

                <p
                  className="
                    mt-1
                    text-[10px]
                    uppercase tracking-[0.12em]
                    text-white/45
                  "
                >
                  Dubai, UAE
                </p>
              </div>

            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="
                relative inline-block
                pb-3
                text-sm font-semibold
              "
            >
              Our Services

              <span
                className="
                  absolute bottom-0 left-0
                  h-px w-14
                  bg-[#D94670]
                "
              />
            </h3>

            <ul
              className="
                mt-5 space-y-4
                text-sm text-white/60
              "
            >
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="
                      transition-colors
                      hover:text-[#F28BA7]
                    "
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3
              className="
                relative inline-block
                pb-3
                text-sm font-semibold
              "
            >
              Explore

              <span
                className="
                  absolute bottom-0 left-0
                  h-px w-14
                  bg-[#D94670]
                "
              />
            </h3>

            <ul
              className="
                mt-5 space-y-4
                text-sm text-white/60
              "
            >
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="
                      transition-colors
                      hover:text-[#F28BA7]
                    "
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="
                relative inline-block
                pb-3
                text-sm font-semibold
              "
            >
              Get in Touch

              <span
                className="
                  absolute bottom-0 left-0
                  h-px w-20
                  bg-[#D94670]
                "
              />
            </h3>

            <div
              className="
                mt-5 space-y-4
                text-sm text-white/60
              "
            >

              {/* Location */}
              <div className="flex items-start gap-3">
                <MapPin
                  className="
                    mt-0.5 size-4
                    shrink-0
                    text-[#F28BA7]
                  "
                />

                <span>
                  Dubai, United Arab Emirates
                </span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <Phone
                  className="
                    size-4
                    shrink-0
                    text-[#F28BA7]
                  "
                />

                <a
                  href="tel:+971545482834"
                  className="
                    transition-colors
                    hover:text-white
                  "
                >
                  +971 54 548 2834
                </a>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail
                  className="
                    mt-0.5 size-4
                    shrink-0
                    text-[#F28BA7]
                  "
                />

                <a
                  href="mailto:info@hawzim.com"
                  className="
                    break-all
                    text-[13.5px]
                    transition-colors
                    hover:text-white
                  "
                >
                  info@hawzim.com
                </a>
              </div>

              {/* Website */}
              <div className="flex items-center gap-3">
                <Globe2
                  className="
                    size-4
                    shrink-0
                    text-[#F28BA7]
                  "
                />

                <a
                  href="https://www.hawzim.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    transition-colors
                    hover:text-white
                  "
                >
                  www.hawzim.com
                </a>
              </div>

            </div>

            {/* Social Icons */}
            <div className="mt-6 flex gap-2">

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  flex size-10
                  items-center justify-center
                  rounded-lg
                  border border-white/15
                  text-white/70
                  transition-all duration-300
                  hover:border-[#D94670]
                  hover:bg-[#D94670]
                  hover:text-white
                "
              >
                <FaInstagram className="size-4" />
              </a>

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="
                  flex size-10
                  items-center justify-center
                  rounded-lg
                  border border-white/15
                  text-white/70
                  transition-all duration-300
                  hover:border-blue-600
                  hover:bg-blue-600
                  hover:text-white
                "
              >
                <FaFacebookF className="size-4" />
              </a>

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  flex size-10
                  items-center justify-center
                  rounded-lg
                  border border-white/15
                  text-white/70
                  transition-all duration-300
                  hover:border-blue-500
                  hover:bg-blue-500
                  hover:text-white
                "
              >
                <FaLinkedinIn className="size-4" />
              </a>

              <a
                href="https://wa.me/971545482834"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  flex size-10
                  items-center justify-center
                  rounded-lg
                  border border-white/15
                  text-white/70
                  transition-all duration-300
                  hover:border-[#25D366]
                  hover:bg-[#25D366]
                  hover:text-white
                "
              >
                <FaWhatsapp className="size-4" />
              </a>

            </div>

            {/* CTA */}
            <Link
              href="/contact"
              className="
                mt-6
                inline-flex items-center gap-2
                text-xs font-medium
                uppercase tracking-[0.15em]
                text-[#F28BA7]
                transition-colors
                hover:text-white
              "
            >
              Get a Free Quote
              <ArrowUpRight className="size-3.5" />
            </Link>

          </div>
        </div>
      </div>

      {/* Divider */}
      <Separator className="bg-white/10" />

      {/* Bottom Footer */}
      <div
        className="
          mx-auto
          flex max-w-7xl
          flex-col gap-4
          px-5 py-5
          text-xs text-white/45
          sm:px-8
          md:flex-row
          md:items-center
          md:justify-between
          lg:px-10
        "
      >

        <p className="flex flex-wrap items-center gap-1.5">
          © {year ?? "2026"} HAWZIM Shipping & Logistics LLC.
          Made with

          <Heart
            className="
              size-3
              fill-[#D94670]
              text-[#D94670]
            "
          />

          for better logistics.
        </p>

        <div className="flex flex-wrap gap-5">

          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms"
            className="transition-colors hover:text-white"
          >
            Terms & Conditions
          </Link>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
