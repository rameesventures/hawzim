
"use client";

import React from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What shipping services does HAWZIM offer?",
      answer:
        "HAWZIM Shipping & Logistics LLC provides air freight, sea freight, road freight, customs documentation support, import and export coordination, and international freight forwarding services from Dubai, UAE.",
    },
    {
      question: "Do you provide international shipping from Dubai?",
      answer:
        "Yes. We coordinate international freight forwarding through air, sea and road transportation options. Available routes and shipping arrangements depend on the destination, cargo details and carrier availability.",
    },
    {
      question: "What is the difference between air freight and sea freight?",
      answer:
        "Air freight is generally suitable for time-sensitive shipments and smaller cargo, while sea freight is often considered for larger or heavier shipments. The best option depends on your cargo, destination, budget and required delivery timeline.",
    },
    {
      question: "Do you handle FCL and LCL sea freight?",
      answer:
        "We provide coordination for both FCL (Full Container Load) and LCL (Less than Container Load) shipping, subject to route and carrier availability. Contact us with your cargo details to discuss a suitable arrangement.",
    },
    {
      question: "Do you provide customs clearance support in the UAE?",
      answer:
        "We assist with customs documentation coordination and clearance support for import and export shipments in line with applicable UAE requirements. Specific requirements may vary depending on the cargo and shipment.",
    },
    {
      question: "What information is required to get a shipping quotation?",
      answer:
        "To help us prepare a quotation, please share your cargo type, weight, dimensions, pickup location, destination, preferred shipping method and any special handling requirements. Additional details may be requested depending on your shipment.",
    },
    {
      question: "How long does international shipping take?",
      answer:
        "Transit time varies depending on the destination, transportation method, carrier schedules, customs procedures and other operational factors. Share your shipment details with us so we can help check the available options and estimated transit time.",
    },
    {
      question: "Can HAWZIM arrange road freight within the UAE and GCC?",
      answer:
        "We coordinate road freight and land transportation for shipments within the UAE and selected GCC and regional routes, subject to route availability and shipment requirements.",
    },
    {
      question: "Can I ship commercial goods through HAWZIM?",
      answer:
        "Yes. We support businesses with freight forwarding and import/export shipment coordination. Share your cargo details, origin and destination so we can understand your requirements and discuss suitable shipping options.",
    },
    {
      question: "How can I request a shipping quote?",
      answer:
        "You can contact our team through the Contact Us page, email or WhatsApp. Share your shipment details and preferred transportation method, and our team will guide you through the next steps.",
    },
  ];

  return (
    <section className="w-full bg-[#F8FAFD] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-8 sm:mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D94670]/20 bg-white px-4 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#173B70] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D94670]" />
            Got Questions?
          </div>

          <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#173B70] sm:text-4xl">
            Frequently Asked{" "}
            <span className="text-[#D94670]">Questions.</span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-[15px]">
            Find answers to common questions about our freight forwarding,
            shipping services, customs support and quotation process.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single"  className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="border-b border-[#DCE3ED]"
            >
              <AccordionTrigger className="gap-4 py-5 text-left text-sm font-semibold text-[#173B70] hover:no-underline hover:text-[#D94670] sm:text-base">
                <span className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 text-[#D94670]">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <span>{faq.question}</span>
                </span>
              </AccordionTrigger>

              <AccordionContent className="pb-5 pl-10 text-sm leading-7 text-slate-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Bottom CTA */}
        <div className="mt-8 rounded-2xl border border-[#DCE3ED] bg-white p-5 sm:mt-10 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
          <div>
            <h3 className="font-heading text-xl font-semibold text-[#173B70]">
              Still Have Questions?
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Let’s discuss your cargo requirements and find a suitable
              shipping solution.
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#173B70] px-5 text-sm font-medium text-white transition-colors hover:bg-[#D94670] sm:mt-0"
          >
            Contact Us
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
