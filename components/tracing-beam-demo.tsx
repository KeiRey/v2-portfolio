"use client";
import React from "react";
import { calsans } from "@/fonts/calsans";

import { twMerge } from "tailwind-merge";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { workExperienceData } from "@/data/workExperience";

export default function TracingBeamDemo() {
  return (
    <TracingBeam className="px-6">
      <div className="max-w-2xl mx-auto antialiased pt-4 relative">
        {workExperienceData.map((item, index) => (
          <div key={`content-${index}`} className="mb-12">
            <span className="inline-block bg-neutral-900 dark:bg-neutral-800 text-white rounded-full text-xs font-mono px-3 py-1 mb-4">
              {item.badge}
            </span>

            <p className={twMerge(calsans.className, "text-xl md:text-2xl mb-4 text-foreground font-bold")}>
              {item.title}
            </p>

            <div className="text-sm md:text-base text-foreground/80 dark:text-foreground/70">
              {/* {item?.image && (
                <img
                  src={item.image}
                  alt="work experience thumbnail"
                  height="1000"
                  width="1000"
                  className="rounded-lg mb-6 object-cover w-full max-h-[320px] shadow-md"
                />
              )} */}
              {item.description.map((paragraph, pIdx) => (
                <p key={pIdx} className="mb-4 leading-relaxed font-sans">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </TracingBeam>
  );
}
