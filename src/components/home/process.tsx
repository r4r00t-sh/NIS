"use client";

import { useState } from "react";
import { approachContent } from "@/content/approach";

export function Process() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <div className="hidden gap-0 md:grid md:grid-cols-3">
        {approachContent.steps.map((step) => (
          <div key={step.number} className="border-t border-line pt-6 pr-6">
            <p className="font-display text-3xl font-light text-pine-700">{step.number}</p>
            <h3 className="type-card mt-3">{step.title}</h3>
            <p className="mt-3 text-text-600">{step.body}</p>
          </div>
        ))}
      </div>
      <div className="md:hidden">
        {approachContent.steps.map((step, index) => {
          const expanded = open === index;
          return (
            <div key={step.number} className="border-t border-line">
              <button
                type="button"
                className="flex min-h-14 w-full items-center justify-between py-3 text-left"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span className="font-display text-2xl font-light">
                  {step.number} {step.title}
                </span>
                <span aria-hidden>{expanded ? "–" : "+"}</span>
              </button>
              {expanded ? <p className="pb-4 text-text-600">{step.body}</p> : null}
            </div>
          );
        })}
      </div>
    </>
  );
}
