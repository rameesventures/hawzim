
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Globe2,
  Send,
  Plane,
  Ship,
  Truck,
  Package,
  CheckCircle2,
  Clock,
  Headset,
  Sparkles,
} from "lucide-react";

// ==========================================
// CONFIGURATION
// ==========================================

const WA = "https://wa.me/971545482834";

const NAVY = "#173B70";
const ROSE = "#D94670";
const DARK_ROSE = "#B8325A";

// ==========================================
// ANIMATIONS
// ==========================================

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
      staggerChildren: 0.13,
    },
  },
};

// ==========================================
// CONTACT DETAILS
// ==========================================

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    subtitle: "Speak with our team",
    value: "+971 54 548 2834",
    link: "tel:+971545482834",
    color: "navy",
  },
  {
    icon: Mail,
    title: "Email Us",
    subtitle: "Send your enquiry",
    value: "info@hawzim.com",
    link: "mailto:info@hawzim.com",
    color: "rose",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    subtitle: "Message us directly",
    value: "Chat with HAWZIM",
    link: WA,
    color: "navy",
  },
];

// ==========================================
// FREIGHT SERVICES
// ==========================================

const freightServices = [
  {
    icon: Plane,
    title: "Air Freight",
    description: "Air cargo coordination",
  },
  {
    icon: Ship,
    title: "Sea Freight",
    description: "Ocean shipping solutions",
  },
  {
    icon: Truck,
    title: "Road Freight",
    description: "Road transport coordination",
  },
  {
    icon: Package,
    title: "Import & Export",
    description: "Shipment coordination",
  },
];

// ==========================================
// CONTACT PAGE
// ==========================================

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const {
      name,
      email,
      phone,
      service,
      message,
    } = formData;

    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !service ||
      !message.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const whatsappMessage = `
Hello HAWZIM Shipping & Logistics LLC,

I would like to enquire about your logistics services.

Name: ${name}
Email: ${email}
Phone: ${phone}
Service Required: ${service}

Message:
${message}

Thank you.
    `.trim();

    const whatsappURL =
      `${WA}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="overflow-hidden bg-[#F8FAFD] text-[#173B70]">

      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section className="
        relative isolate
        flex min-h-[500px]
        items-center justify-center
        overflow-hidden
        bg-[#F8F9FC]
        py-24 sm:py-28 lg:py-32
      ">

        {/* GRID BACKGROUND */}

        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(23,59,112,0.055) 1px, transparent 1px),
              linear-gradient(90deg, rgba(23,59,112,0.055) 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px",
          }}
        />

        {/* LIGHT EFFECTS */}

        <div className="
          pointer-events-none absolute
          -left-40 top-0 -z-10
          h-96 w-96 rounded-full
          bg-[#D94670]/[0.045]
          blur-[110px]
        " />

        <div className="
          pointer-events-none absolute
          -right-40 bottom-0 -z-10
          h-96 w-96 rounded-full
          bg-[#173B70]/[0.045]
          blur-[110px]
        " />

        {/* HERO CONTENT */}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="
            relative mx-auto
            w-full max-w-5xl
            px-5 text-center sm:px-8
          "
        >

          <motion.div
            variants={fadeUp}
            className="
              mb-6 inline-flex
              items-center justify-center
              gap-2 rounded-full
              border border-[#D94670]/20
              bg-[#D94670]/[0.045]
              px-4 py-2.5
              text-[10px] font-bold
              uppercase tracking-[0.2em]
              text-[#D94670]
            "
          >
            <MessageCircle size={13} />
            Contact HAWZIM
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="
              text-4xl font-extrabold
              leading-[1.12] tracking-tight
              text-[#173B70]
              sm:text-5xl md:text-6xl
              lg:text-[64px]
            "
          >
            Let's Move Your

            <span className="
              mt-1 block
              bg-gradient-to-r
              from-[#D94670]
              via-[#B8325A]
              to-[#173B70]
              bg-clip-text text-transparent
            ">
              Business Forward.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="
              mx-auto mt-7 max-w-2xl
              text-sm leading-8
              text-slate-600 sm:text-base
            "
          >
            Looking for freight forwarding and logistics support?
            Get in touch with HAWZIM Shipping & Logistics LLC.
            Share your shipment requirements and let us discuss
            suitable air, sea and road freight solutions.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="
              mt-9 flex flex-wrap
              items-center justify-center gap-3
            "
          >
            <a
              href="tel:+971545482834"
              className="
                group inline-flex
                items-center justify-center
                gap-2 rounded-full
                bg-[#173B70]
                px-6 py-3.5
                text-sm font-bold text-white
                shadow-md transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#D94670]
              "
            >
              <Phone size={16} />
              Call Us Now
              <ArrowUpRight size={16} />
            </a>

            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center
                justify-center gap-2
                rounded-full bg-[#D94670]
                px-6 py-3.5
                text-sm font-bold text-white
                shadow-md transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#B8325A]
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
              text-xs font-medium text-slate-500
            "
          >
            <span className="h-2 w-2 rounded-full bg-[#D94670]" />
            Based in Dubai, United Arab Emirates
          </motion.div>

        </motion.div>
      </section>

      {/* ==========================================
          CONTACT INFORMATION CARDS
      ========================================== */}

      <section className="relative py-16 sm:py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <p className="
              text-xs font-bold uppercase
              tracking-[0.2em] text-[#D94670]
            ">
              Get In Touch
            </p>

            <h2 className="
              mt-4 text-3xl font-bold
              text-[#173B70] sm:text-4xl
            ">
              We're Here to Help
            </h2>

            <p className="
              mx-auto mt-4 max-w-xl
              text-sm leading-7 text-slate-500
            ">
              Have questions about your shipment?
              Contact our team through your preferred channel.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-5 md:grid-cols-3"
          >
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <motion.a
                  variants={fadeUp}
                  key={item.title}
                  href={item.link}
                  target={item.title === "WhatsApp" ? "_blank" : undefined}
                  rel={item.title === "WhatsApp" ? "noopener noreferrer" : undefined}
                  className="
                    group rounded-3xl
                    border border-[#E2EAF3]
                    bg-white p-7
                    transition-all duration-300
                    hover:-translate-y-2
                    hover:border-[#D94670]/40
                    hover:shadow-xl
                    hover:shadow-[#173B70]/[0.07]
                  "
                >
                  <div className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl
                    bg-[#FCEAF0]
                    text-[#D94670]
                    transition-all duration-300
                    group-hover:bg-[#173B70]
                    group-hover:text-white
                  ">
                    <Icon size={25} />
                  </div>

                  <h3 className="
                    mt-6 text-lg font-bold
                    text-[#173B70]
                  ">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {item.subtitle}
                  </p>

                  <p className="
                    mt-5 text-sm font-semibold
                    text-[#D94670]
                  ">
                    {item.value}
                  </p>

                  <div className="
                    mt-5 flex items-center gap-2
                    text-xs font-bold text-[#173B70]
                    transition-all group-hover:gap-3
                  ">
                    Contact Now
                    <ArrowUpRight size={15} />
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          CONTACT FORM SECTION
      ========================================== */}

      <section id="contact-form" className="
        relative overflow-hidden
        bg-[#EEF3FA] py-20 sm:py-24
      ">

        {/* GRID */}

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(23,59,112,0.035) 1px, transparent 1px),
              linear-gradient(90deg, rgba(23,59,112,0.035) 1px, transparent 1px)
            `,
            backgroundSize: "42px 42px",
          }}
        />

        <div className="
          relative mx-auto grid
          max-w-7xl items-start
          gap-10 px-4
          sm:px-6 lg:grid-cols-5 lg:px-8
        ">

          {/* LEFT CONTENT */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >

            <p className="
              text-xs font-bold uppercase
              tracking-[0.2em] text-[#D94670]
            ">
              Send An Enquiry
            </p>

            <h2 className="
              mt-4 text-3xl font-bold
              leading-tight text-[#173B70]
              sm:text-4xl
            ">
              Tell Us About Your
              <span className="
                block bg-gradient-to-r
                from-[#D94670] to-[#173B70]
                bg-clip-text text-transparent
              ">
                Shipment.
              </span>
            </h2>

            <p className="
              mt-5 text-sm leading-8
              text-slate-600 sm:text-base
            ">
              Share your cargo details, origin and destination.
              Our team can review your requirements and discuss
              suitable freight coordination options.
            </p>

            {/* SERVICE HIGHLIGHTS */}

            <div className="mt-9 space-y-5">

              {freightServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="flex items-center gap-4"
                  >
                    <div className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-xl bg-white
                      text-[#D94670]
                      shadow-sm
                    ">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="
                        text-sm font-bold text-[#173B70]
                      ">
                        {service.title}
                      </h3>

                      <p className="
                        mt-1 text-xs text-slate-500
                      ">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* SUPPORT CARD */}

            <div className="
              mt-9 rounded-2xl
              border border-[#D94670]/15
              bg-white p-5
            ">
              <div className="flex items-center gap-3">
                <div className="
                  flex h-11 w-11 items-center
                  justify-center rounded-xl
                  bg-[#FCEAF0] text-[#D94670]
                ">
                  <Headset size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#173B70]">
                    Need Quick Assistance?
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Contact us directly on WhatsApp.
                  </p>
                </div>
              </div>

              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-5 flex items-center
                  justify-center gap-2
                  rounded-full bg-[#D94670]
                  px-5 py-3 text-sm
                  font-bold text-white
                  transition hover:bg-[#B8325A]
                "
              >
                <MessageCircle size={17} />
                Chat With Our Team
              </a>
            </div>

          </motion.div>

          {/* RIGHT FORM */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="
              rounded-[28px] border
              border-[#DFE7F1]
              bg-white p-6
              shadow-[0_20px_60px_rgba(23,59,112,0.07)]
              sm:p-9 lg:col-span-3
            "
          >

            <div className="mb-8">
              <span className="
                inline-flex items-center
                gap-2 rounded-full
                bg-[#FCEAF0] px-3 py-2
                text-[10px] font-bold
                uppercase tracking-wider
                text-[#D94670]
              ">
                <Sparkles size={13} />
                Freight Enquiry Form
              </span>

              <h3 className="
                mt-5 text-2xl font-bold
                text-[#173B70]
              ">
                Request a Free Quote
              </h3>

              <p className="
                mt-2 text-sm leading-6
                text-slate-500
              ">
                Fill in your details and tell us what you need.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME + EMAIL */}

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="
                    mb-2 block text-xs
                    font-bold text-[#173B70]
                  ">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="
                      w-full rounded-xl
                      border border-[#DFE7F1]
                      bg-[#F8FAFD]
                      px-4 py-3.5
                      text-sm text-[#173B70]
                      outline-none transition
                      placeholder:text-slate-400
                      focus:border-[#D94670]
                      focus:ring-4
                      focus:ring-[#D94670]/10
                    "
                  />
                </div>

                <div>
                  <label className="
                    mb-2 block text-xs
                    font-bold text-[#173B70]
                  ">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="
                      w-full rounded-xl
                      border border-[#DFE7F1]
                      bg-[#F8FAFD]
                      px-4 py-3.5
                      text-sm text-[#173B70]
                      outline-none transition
                      placeholder:text-slate-400
                      focus:border-[#D94670]
                      focus:ring-4
                      focus:ring-[#D94670]/10
                    "
                  />
                </div>

              </div>

              {/* PHONE + SERVICE */}

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="
                    mb-2 block text-xs
                    font-bold text-[#173B70]
                  ">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+971 XX XXX XXXX"
                    required
                    className="
                      w-full rounded-xl
                      border border-[#DFE7F1]
                      bg-[#F8FAFD]
                      px-4 py-3.5
                      text-sm text-[#173B70]
                      outline-none transition
                      placeholder:text-slate-400
                      focus:border-[#D94670]
                      focus:ring-4
                      focus:ring-[#D94670]/10
                    "
                  />
                </div>

                <div>
                  <label className="
                    mb-2 block text-xs
                    font-bold text-[#173B70]
                  ">
                    Service Required *
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="
                      w-full rounded-xl
                      border border-[#DFE7F1]
                      bg-[#F8FAFD]
                      px-4 py-3.5
                      text-sm text-[#173B70]
                      outline-none transition
                      focus:border-[#D94670]
                      focus:ring-4
                      focus:ring-[#D94670]/10
                    "
                  >
                    <option value="">
                      Select a service
                    </option>

                    <option value="Air Freight">
                      Air Freight
                    </option>

                    <option value="Sea Freight">
                      Sea Freight
                    </option>

                    <option value="Road Freight">
                      Road Freight
                    </option>

                    <option value="Customs Clearance Support">
                      Customs Clearance Support
                    </option>

                    <option value="Import & Export">
                      Import & Export
                    </option>

                    <option value="International Freight Forwarding">
                      International Freight Forwarding
                    </option>

                    <option value="Other Enquiry">
                      Other Enquiry
                    </option>
                  </select>
                </div>

              </div>

              {/* MESSAGE */}

              <div>
                <label className="
                  mb-2 block text-xs
                  font-bold text-[#173B70]
                ">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  placeholder="Tell us about your cargo, origin, destination and shipping requirements..."
                  className="
                    w-full resize-none
                    rounded-xl
                    border border-[#DFE7F1]
                    bg-[#F8FAFD]
                    px-4 py-3.5
                    text-sm leading-7
                    text-[#173B70]
                    outline-none transition
                    placeholder:text-slate-400
                    focus:border-[#D94670]
                    focus:ring-4
                    focus:ring-[#D94670]/10
                  "
                />
              </div>

              {/* ERROR */}

              {error && (
                <p
                  role="alert"
                  className="
                    rounded-xl border
                    border-red-200 bg-red-50
                    px-4 py-3 text-sm text-red-600
                  "
                >
                  {error}
                </p>
              )}

              {/* SUBMIT */}

              <button
                type="submit"
                className="
                  group flex w-full
                  items-center justify-center
                  gap-3 rounded-full
                  bg-[#173B70]
                  px-7 py-4
                  text-sm font-bold text-white
                  shadow-lg shadow-[#173B70]/10
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[#D94670]
                  hover:shadow-[#D94670]/20
                "
              >
                Send Enquiry on WhatsApp

                <Send
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <p className="
                text-center text-[11px]
                leading-6 text-slate-400
              ">
                Your enquiry will open in WhatsApp.
                Please review and send the message to contact HAWZIM.
              </p>

            </form>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          LOCATION / MAP SECTION
      ========================================== */}

      <section className="relative py-20 sm:py-24">

        <div className="
          mx-auto max-w-7xl
          px-4 sm:px-6 lg:px-8
        ">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="
              mb-12 text-center
            "
          >
            <p className="
              text-xs font-bold uppercase
              tracking-[0.2em] text-[#D94670]
            ">
              Our Location
            </p>

            <h2 className="
              mt-4 text-3xl font-bold
              text-[#173B70] sm:text-4xl
            ">
              Based in Dubai, UAE
            </h2>

            <p className="
              mx-auto mt-4 max-w-xl
              text-sm leading-7 text-slate-500
            ">
              Connect with HAWZIM Shipping & Logistics LLC
              for your freight forwarding and cargo requirements.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="
              grid overflow-hidden
              rounded-[28px]
              border border-[#DFE7F1]
              bg-white shadow-sm
              lg:grid-cols-5
            "
          >

            {/* MAP */}

            <div className="
              relative min-h-[320px]
              bg-[#EEF3FA]
              lg:col-span-3
            ">
              <iframe
                title="Dubai United Arab Emirates Map"
                src="https://maps.google.com/maps?q=Dubai%2C%20United%20Arab%20Emirates&t=&z=11&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* LOCATION DETAILS */}

            <div className="
              flex flex-col justify-center
              p-7 sm:p-10
              lg:col-span-2
            ">

              <div className="
                flex h-14 w-14
                items-center justify-center
                rounded-2xl bg-[#FCEAF0]
                text-[#D94670]
              ">
                <MapPin size={27} />
              </div>

              <h3 className="
                mt-6 text-2xl font-bold
                text-[#173B70]
              ">
                HAWZIM Shipping & Logistics LLC
              </h3>

              <p className="
                mt-3 text-sm leading-7
                text-slate-500
              ">
                Dubai, United Arab Emirates.
                Contact our team to discuss your cargo
                movement and shipping requirements.
              </p>

              <div className="mt-7 space-y-5">

                <a
                  href="tel:+971545482834"
                  className="
                    flex items-center gap-3
                    text-sm font-medium
                    text-[#173B70]
                    hover:text-[#D94670]
                  "
                >
                  <Phone size={18} className="text-[#D94670]" />
                  +971 54 548 2834
                </a>

                <a
                  href="mailto:info@hawzim.com"
                  className="
                    flex items-center gap-3
                    break-all text-sm
                    font-medium text-[#173B70]
                    hover:text-[#D94670]
                  "
                >
                  <Mail size={18} className="shrink-0 text-[#D94670]" />
                  info@hawzim.com
                </a>

                <a
                  href="https://www.hawzim.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center gap-3
                    text-sm font-medium
                    text-[#173B70]
                    hover:text-[#D94670]
                  "
                >
                  <Globe2 size={18} className="text-[#D94670]" />
                  www.hawzim.com
                </a>

              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Dubai%2C%20United%20Arab%20Emirates"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-8 inline-flex
                  w-fit items-center gap-2
                  rounded-full bg-[#173B70]
                  px-6 py-3.5
                  text-sm font-bold text-white
                  transition hover:bg-[#D94670]
                "
              >
                Explore Location
                <ArrowUpRight size={16} />
              </a>

            </div>

          </motion.div>

          <p className="
            mt-4 text-center
            text-xs text-slate-400
          ">
            Map shows Dubai, UAE as a general location,
            not a verified HAWZIM office address.
          </p>

        </div>
      </section>

      {/* ==========================================
          FINAL CTA SECTION
      ========================================== */}

      <section className="
        relative isolate overflow-hidden
        bg-[#102B50] py-20 sm:py-24
      ">

        {/* GRID */}

        <div
          className="
            pointer-events-none
            absolute inset-0 -z-10
          "
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px",
          }}
        />

        <div className="
          pointer-events-none absolute
          -right-32 -top-32 -z-10
          h-96 w-96 rounded-full
          bg-[#D94670]/15 blur-[120px]
        " />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="
            relative mx-auto
            max-w-4xl px-5 text-center
          "
        >

          <div className="
            mx-auto flex h-16 w-16
            items-center justify-center
            rounded-2xl
            border border-white/10
            bg-white/10 text-[#F28AA7]
          ">
            <Package size={30} />
          </div>

          <h2 className="
            mt-7 text-3xl font-bold
            leading-tight text-white
            sm:text-4xl lg:text-5xl
          ">
            Ready to Move Your Cargo?

            <span className="
              mt-2 block
              bg-gradient-to-r
              from-[#F28AA7] to-[#D94670]
              bg-clip-text text-transparent
            ">
              Let's Talk Logistics.
            </span>
          </h2>

          <p className="
            mx-auto mt-5 max-w-2xl
            text-sm leading-8
            text-white/65 sm:text-base
          ">
            Tell us about your shipment requirements.
            Our team is ready to discuss suitable freight
            options and logistics coordination support.
          </p>

          <div className="
            mt-9 flex flex-wrap
            justify-center gap-3
          ">

            <Link
              href="/services"
              className="
                inline-flex items-center
                gap-2 rounded-full
                bg-[#D94670]
                px-7 py-4
                text-sm font-bold text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#B8325A]
              "
            >
              Explore Our Services
              <ArrowUpRight size={17} />
            </Link>

            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center
                gap-2 rounded-full
                border border-white/25
                bg-white/5
                px-7 py-4
                text-sm font-bold text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#D94670]
                hover:bg-[#D94670]
              "
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>

          </div>

        </motion.div>
      </section>

    </main>
  );
}
