"use client";

import { CheckCircle2, ShieldAlert, CreditCard } from "lucide-react";
import { LocalizedContent } from "@/data/voterEducation";

interface VoterGuideProps {
  content: LocalizedContent;
}

export function VoterGuide({ content }: VoterGuideProps) {
  return (
    <div className="space-y-6">
      <section
        id="voting-guide"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
      >
        <h2 className="text-xl font-bold text-slate-900">
          {content.guideTitle}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{content.guideSubtitle}</p>

        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {content.steps.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#006b3f] text-xs font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-3 text-sm font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-[#006b3f]" aria-hidden="true" />
            {content.pvcTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {content.pvcTips.map((tip, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#006b3f]"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-600" aria-hidden="true" />
            {content.rightsTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {content.rightsList.map((right, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <span>{right}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
