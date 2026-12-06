"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

export type FaqItem = { question: string; answer: string };
export type FaqGroup = { title: string; items: FaqItem[] };

export function FaqAccordion({ groups }: { groups: FaqGroup[] }) {
  const [open, setOpen] = useState<string | null>(`${groups[0]?.title}-0`);

  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.title}>
          <h2 className="mb-4 flex items-center gap-3">
            <span className="h-1.5 w-1.5 bg-acid" />
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-acid">
              {group.title}
            </span>
            <span className="h-px flex-1 bg-line" />
          </h2>
          <div className="border border-line">
            {group.items.map((item, index) => {
              const id = `${group.title}-${index}`;
              const expanded = open === id;
              return (
                <div key={id} className="border-b border-line last:border-b-0">
                  <button
                    onClick={() => setOpen(expanded ? null : id)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition hover:bg-bone/[0.02]"
                    aria-expanded={expanded}
                    aria-controls={`panel-${id}`}
                  >
                    <span className="text-[0.88rem] font-medium text-bone/85">{item.question}</span>
                    <Icon
                      name="plus"
                      size={15}
                      className={`shrink-0 text-acid transition-transform duration-300 ${expanded ? "rotate-45" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        id={`panel-${id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-[0.82rem] leading-relaxed text-bone/50">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
