"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqData {
  eyebrow?: string;
  title: string;
  description?: string;
  faqs: FaqItem[];
  cta?: {
    label: string;
    href: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

interface FaqListProps {
  faq: FaqData;
}

function FaqList({ faq }: FaqListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-px">
      {faq.faqs.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-button-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div
            key={index}
            className="border-b border-white/10 bg-neutral-950/50"
          >
            <h3>
              <button
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(index)}
                className="group flex w-full items-center justify-between py-4 px-1 min-h-11 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              >
                <span className="text-sm font-medium text-neutral-100 transition-colors duration-200 group-hover:text-white">
                  {item.question}
                </span>
                <span className="ml-4 flex-shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`text-neutral-400 transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 text-sm leading-relaxed text-neutral-400">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FaqSection() {
  const { faq } = siteConfig;

  if (!faq) return null;

  return (
    <SectionWrapper id="faq" className="bg-neutral-950">
      <Container>
        <div className="flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col items-center gap-4 text-center mx-auto max-w-2xl">
            {faq.eyebrow && (
              <span className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                {faq.eyebrow}
              </span>
            )}
            <h2 className="text-2xl font-semibold text-white lg:text-3xl">
              {faq.title}
            </h2>
            {faq.description && (
              <p className="text-sm text-neutral-400 leading-relaxed">
                {faq.description}
              </p>
            )}
          </div>

          <FaqList faq={faq} />

          {faq.cta && (
            <div className="flex flex-col items-center gap-4 pt-4">
              <a
                href={faq.cta.href}
                target="_blank"
                className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition-colors duration-200 hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 !no-underline hover:!no-underline"
              >
                {faq.cta.label}
              </a>
              <a
                href={faq.cta.secondaryHref}
                className="text-sm text-neutral-500 transition-colors duration-200 hover:text-neutral-300 !text-white/65"
              >
                {faq.cta.secondaryLabel}
              </a>
            </div>
          )}
        </div>
      </Container>
    </SectionWrapper>
  );
}
