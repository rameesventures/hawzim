
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  X,
  MessageCircle,
  ChevronRight,
  ArrowLeft,
  RotateCcw,
  Phone,
  Sparkles,
  Ship,
  Plane,
  Truck,
  FileCheck,
  Building2,
  Package,
  Globe2,
  ClipboardList,
  Headset,
  ExternalLink,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/971545482834";
const PHONE_NUMBER = "+971545482834";

const mainMenu = [
  { id: "services", label: "Our Shipping Services", icon: Ship },
  { id: "quotation", label: "Shipping & Quotations", icon: ClipboardList },
  { id: "customs", label: "Customs & Documentation", icon: FileCheck },
  { id: "company", label: "About HAWZIM", icon: Building2 },
];

const questionGroups = {
  services: {
    title: "Our Shipping Services",
    description: "Choose a shipping service to learn more.",
    questions: [
      {
        label: "What shipping services do you offer?",
        answer:
          "HAWZIM Shipping & Logistics LLC provides air freight, sea freight, road freight, customs documentation support, import and export coordination, and international freight forwarding services from Dubai, UAE.",
      },
      {
        label: "Do you provide air freight services?",
        answer:
          "Yes. We coordinate air freight shipments from Dubai, UAE, for businesses shipping goods internationally. Available routes, carrier options and transit estimates depend on your cargo and destination.",
      },
      {
        label: "Do you handle sea freight shipments?",
        answer:
          "Yes. We coordinate sea freight services, including FCL (Full Container Load) and LCL (Less than Container Load), subject to route and carrier availability.",
      },
      {
        label: "Do you provide road freight services?",
        answer:
          "We coordinate road freight and land transportation for local UAE, GCC and regional shipments, subject to route availability and shipment requirements.",
      },
      {
        label: "Do you support international freight forwarding?",
        answer:
          "Yes. We coordinate international freight forwarding through air, sea and road transportation options, depending on your cargo, origin and destination.",
      },
      {
        label: "Can you help with import and export shipments?",
        answer:
          "Yes. We support businesses with import and export logistics coordination, including shipment planning and transportation arrangements based on their requirements.",
      },
    ],
  },

  quotation: {
    title: "Shipping & Quotations",
    description: "Select a question about shipping and quotations.",
    questions: [
      {
        label: "How can I get a shipping quotation?",
        answer:
          "You can request a quotation by contacting our team through WhatsApp, phone or our Contact page. Share your cargo details, pickup location, destination and preferred shipping method so we can review your requirements.",
        link: {
          label: "Request a Quote",
          href: "/contact",
          internal: true,
        },
      },
      {
        label: "What information is needed for a quotation?",
        answer:
          "Please share the cargo type, weight, dimensions, pickup location, destination, preferred shipping method and any special handling requirements. Additional information may be needed depending on your shipment.",
      },
      {
        label: "How long does international shipping take?",
        answer:
          "Transit time depends on the destination, shipping method, carrier schedules, customs procedures and other operational factors. Contact us with your shipment details to check available options and estimated transit time.",
      },
      {
        label: "Can I choose between air and sea freight?",
        answer:
          "Yes. We can help you review available air and sea freight options based on your cargo size, destination, budget and required timeline.",
      },
      {
        label: "Do shipping charges vary by destination?",
        answer:
          "Yes. Shipping costs can vary depending on the destination, cargo weight and dimensions, transportation method, carrier charges and any additional services required. Contact us for a shipment-specific quotation.",
      },
      {
        label: "Can I discuss my shipment before booking?",
        answer:
          "Absolutely. You can contact our team to discuss your cargo requirements, destination and preferred shipping method before proceeding with a shipment arrangement.",
      },
    ],
  },

  customs: {
    title: "Customs & Documentation",
    description: "Find out more about customs and shipping documentation.",
    questions: [
      {
        label: "Do you provide customs clearance support?",
        answer:
          "We provide customs documentation coordination and clearance support for import and export shipments in line with applicable UAE requirements. Specific procedures depend on the cargo and shipment details.",
      },
      {
        label: "What documents are required for shipping?",
        answer:
          "Common shipping documents may include a commercial invoice, packing list and transport documents. Additional permits, certificates or declarations may be required depending on the cargo, origin and destination.",
      },
      {
        label: "Do documentation requirements vary by country?",
        answer:
          "Yes. Import and export documentation requirements vary depending on the destination country, type of goods and applicable customs regulations. We can help coordinate documentation requirements for your shipment.",
      },
      {
        label: "Can you help with import documentation?",
        answer:
          "We assist with coordinating import and export shipping documentation. The exact documents required depend on the goods being shipped and the applicable regulations.",
      },
      {
        label: "What happens if my shipment needs additional documents?",
        answer:
          "Additional documentation may be requested depending on the cargo type and customs requirements. Our team can help coordinate the relevant shipping documentation based on the shipment details.",
      },
    ],
  },

  company: {
    title: "About HAWZIM",
    description: "Learn more about HAWZIM Shipping & Logistics LLC.",
    questions: [
      {
        label: "What is HAWZIM Shipping & Logistics LLC?",
        answer:
          "HAWZIM Shipping & Logistics LLC is a Dubai, UAE-based freight forwarding and logistics company focused on coordinating air freight, sea freight, road freight and international shipping requirements for businesses.",
      },
      {
        label: "Where is HAWZIM based?",
        answer:
          "HAWZIM Shipping & Logistics LLC is based in Dubai, United Arab Emirates.",
      },
      {
        label: "Who can use your shipping services?",
        answer:
          "Our freight forwarding and logistics coordination services are intended for businesses and customers with import, export and international cargo transportation requirements.",
      },
      {
        label: "How can I contact HAWZIM?",
        answer:
          "You can reach our team by phone, WhatsApp or email. We will be happy to understand your shipping requirements and guide you through the next steps.",
        link: {
          label: "Chat on WhatsApp",
          href: WHATSAPP_URL,
        },
      },
      {
        label: "How can I request a shipping consultation?",
        answer:
          "Share your cargo type, origin, destination and preferred transportation method through our contact page or WhatsApp. Our team can review your requirements and discuss the available options.",
        link: {
          label: "Contact HAWZIM",
          href: "/contact",
          internal: true,
        },
      },
    ],
  },
};

const initialMessage = {
  id: 1,
  role: "bot",
  text: "Hello! 👋 Welcome to HAWZIM Shipping & Logistics LLC. I'm HAWZIM Assistant. How can I help you with your shipping requirements today?",
  options: mainMenu.map((item) => ({
    label: item.label,
    action: item.id,
    icon: item.icon,
  })),
};

export default function HawzimAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([initialMessage]);
  const [activeGroup, setActiveGroup] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isOpen]);

  const addBotMessage = (text, extra = {}) => {
    setMessages((current) => [
      ...current,
      {
        id: Date.now() + Math.random(),
        role: "bot",
        text,
        ...extra,
      },
    ]);
  };

  const addUserMessage = (text) => {
    setMessages((current) => [
      ...current,
      {
        id: Date.now() + Math.random(),
        role: "user",
        text,
      },
    ]);
  };

  const showMainMenu = () => {
    setActiveGroup(null);

    addBotMessage("What would you like to know about?", {
      options: mainMenu.map((item) => ({
        label: item.label,
        action: item.id,
        icon: item.icon,
      })),
    });
  };

  const handleOptionClick = (option) => {
    if (option.action === "restart") {
      setMessages([
        {
          ...initialMessage,
          id: Date.now(),
        },
      ]);
      setActiveGroup(null);
      return;
    }

    if (option.action === "main") {
      addUserMessage("Main menu");
      showMainMenu();
      return;
    }

    const group = questionGroups[option.action];

    if (group) {
      addUserMessage(option.label);
      setActiveGroup(option.action);

      addBotMessage(group.description, {
        options: group.questions.map((question, index) => ({
          label: question.label,
          action: `question-${option.action}-${index}`,
        })),
        showMainMenu: true,
      });

      return;
    }

    if (option.action?.startsWith("question-")) {
      const [, groupId, questionIndex] = option.action.split("-");
      const question =
        questionGroups[groupId]?.questions[Number(questionIndex)];

      if (!question) return;

      addUserMessage(question.label);
      setActiveGroup(groupId);

      addBotMessage(question.answer, {
        link: question.link,
        showMainMenu: true,
        showBack: true,
      });
    }
  };

  const goBack = () => {
    if (!activeGroup) {
      showMainMenu();
      return;
    }

    const group = questionGroups[activeGroup];

    addBotMessage(group.description, {
      options: group.questions.map((question, index) => ({
        label: question.label,
        action: `question-${activeGroup}-${index}`,
      })),
      showMainMenu: true,
    });
  };

  const resetChat = () => {
    setMessages([
      {
        ...initialMessage,
        id: Date.now(),
      },
    ]);
    setActiveGroup(null);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close HAWZIM Assistant" : "Open HAWZIM Assistant"}
        className="fixed bottom-5 right-5 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#173B70] text-white shadow-xl shadow-[#173B70]/25 transition hover:bg-[#D94670] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
      >
        {isOpen ? (
          <X size={25} />
        ) : (
          <MessageCircle size={27} />
        )}

        {!isOpen && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#D94670] text-[10px] font-bold text-white">
            1
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            aria-label="HAWZIM chat window"
            className="fixed bottom-[90px] right-3 z-[998] flex h-[min(680px,calc(100dvh-120px))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-[24px] border border-[#DCE3ED] bg-white shadow-2xl shadow-[#173B70]/20 sm:bottom-28 sm:right-7"
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-[#173B70] px-5 py-4 text-white">
              <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-[#D94670]/30 blur-2xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                    <Bot size={25} />
                  </div>

                  <div>
                    <h3 className="text-base font-bold tracking-wide">
                      HAWZIM Assistant
                    </h3>

                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/75">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Shipping & Logistics Support
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={resetChat}
                    aria-label="Restart chat"
                    title="Restart chat"
                    className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chat"
                    className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <X size={19} />
                  </button>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-[#F8FAFD] px-4 py-5">
              <div className="text-center">
                <span className="rounded-full bg-[#EAF0F8] px-3 py-1 text-[10px] font-medium text-[#173B70]">
                  YOUR SHIPPING ASSISTANT
                </span>
              </div>

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-2 ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {message.role === "bot" && (
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#173B70] text-white">
                      <Bot size={17} />
                    </div>
                  )}

                  <div
                    className={`flex max-w-[84%] flex-col ${
                      message.role === "user"
                        ? "items-end"
                        : "items-start"
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-3.5 py-3 text-[13px] leading-6 ${
                        message.role === "user"
                          ? "rounded-tr-sm bg-[#173B70] text-white"
                          : "rounded-tl-sm border border-[#DCE3ED] bg-white text-[#173B70] shadow-sm"
                      }`}
                    >
                      {message.text}
                    </div>

                    {/* Message Link */}
                    {message.link && (
                      <a
                        href={message.link.href}
                        target={
                          message.link.internal ? undefined : "_blank"
                        }
                        rel={
                          message.link.internal
                            ? undefined
                            : "noreferrer"
                        }
                        className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#FCECF1] px-3 py-2 text-xs font-semibold text-[#D94670] transition hover:bg-[#F9DDE6]"
                      >
                        {message.link.label}
                        <ExternalLink size={13} />
                      </a>
                    )}

                    {/* Options */}
                    {message.options && (
                      <div className="mt-2 flex w-full flex-col gap-2">
                        {message.options.map((option) => {
                          const OptionIcon = option.icon;

                          return (
                            <button
                              key={option.action}
                              type="button"
                              onClick={() => handleOptionClick(option)}
                              className="group flex w-full items-center justify-between gap-2 rounded-xl border border-[#DCE3ED] bg-white px-3 py-2.5 text-left text-xs font-medium text-[#173B70] shadow-sm transition hover:border-[#D94670]/50 hover:bg-[#FDF5F8]"
                            >
                              <span className="flex items-center gap-2">
                                {OptionIcon && (
                                  <OptionIcon
                                    size={16}
                                    className="shrink-0 text-[#D94670]"
                                  />
                                )}
                                {option.label}
                              </span>

                              <ChevronRight
                                size={15}
                                className="shrink-0 text-[#94A3B8] transition group-hover:translate-x-0.5 group-hover:text-[#D94670]"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Back Button */}
                    {message.showBack && (
                      <button
                        type="button"
                        onClick={goBack}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D94670] hover:text-[#173B70]"
                      >
                        <ArrowLeft size={14} />
                        Back to questions
                      </button>
                    )}

                    {/* Main Menu */}
                    {message.showMainMenu && (
                      <button
                        type="button"
                        onClick={() => {
                          addUserMessage("Main menu");
                          showMainMenu();
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D94670] hover:text-[#173B70]"
                      >
                        <RotateCcw size={13} />
                        Main menu
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <div ref={chatEndRef} />
            </div>

            {/* Footer */}
            <div className="border-t border-[#DCE3ED] bg-white px-4 py-3">
              <div className="mb-2 flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
                <Sparkles size={12} className="text-[#D94670]" />
                Choose a question to get started
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE3ED] py-2.5 text-xs font-semibold text-[#173B70] transition hover:bg-[#F8FAFD]"
                >
                  <Phone size={14} className="text-[#D94670]" />
                  Call Us
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#D94670] py-2.5 text-xs font-semibold text-white transition hover:bg-[#173B70]"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              </div>

              <p className="mt-2 text-center text-[9px] leading-4 text-slate-400">
                For shipment-specific information and quotations,
                please contact our team directly.
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
