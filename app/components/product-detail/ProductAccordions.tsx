"use client";

import { useState } from "react";

type Section = {
  key: string;
  title: string;
  content: string;
};

type ProductAccordionsProps = {
  sections: Section[];
};

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 text-neutral-700 transition-transform duration-200 ${
        open ? "rotate-180" : "rotate-0"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 7.5 10 12.5 15 7.5" />
    </svg>
  );
}

export default function ProductAccordions({
  sections,
}: ProductAccordionsProps) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="border-t border-neutral-200">
      {sections.map((section) => {
        const isOpen = openKey === section.key;

        return (
          <div key={section.key} className="border-b border-neutral-200">
            <button
              type="button"
              onClick={() => setOpenKey(isOpen ? null : section.key)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
            >
              <span className="text-[10px] uppercase tracking-[0.28em] text-neutral-900 md:text-[11px]">
                {section.title}
              </span>
              <Chevron open={isOpen} />
            </button>

            <div
              className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-5 md:pb-6">
                  <p className="max-w-[520px] whitespace-pre-line pr-6 text-[12px] leading-7 text-neutral-700 md:text-[13px] md:leading-8">
                    {section.content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}