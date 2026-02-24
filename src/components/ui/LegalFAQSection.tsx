"use client";

import { useState } from "react";

export type FAQItem = {
  question: string;
  answer: string;
};

type LegalFAQSectionProps = {
  faqs: FAQItem[];
};

export function LegalFAQSection({ faqs }: LegalFAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!faqs || faqs.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border border-border rounded-lg overflow-hidden"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-4 text-left bg-background hover:bg-muted/10 transition-colors"
            aria-expanded={openIndex === index}
          >
            <span className="font-medium text-foreground">{faq.question}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-transform ${openIndex === index ? "rotate-180" : ""}`}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          {openIndex === index && (
            <div className="p-4 pt-0 text-muted bg-muted/5">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
