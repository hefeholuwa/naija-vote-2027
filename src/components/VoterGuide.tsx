"use client";

import { CheckCircle2, CreditCard, ShieldAlert } from "lucide-react";
import { LocalizedContent } from "@/data/voterEducation";

interface VoterGuideProps {
  content: LocalizedContent;
}

export function VoterGuide({ content }: VoterGuideProps) {
  return (
    <section id="voting-guide" className="scroll-mt-20 space-y-8">
      <div className="border-b-2 border-[#0d1b14] pb-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
          02 / Election Day Playbook
        </p>
        <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14]">
          {content.guideTitle}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{content.guideSubtitle}</p>
      </div>

      <ol className="grid border border-[#0d1b14] bg-white sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#0d1b14]/15">
        {content.steps.map((item) => (
          <li
            key={item.step}
            className="flex flex-col justify-between p-5 transition-colors hover:bg-[#eae8e0]/50"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#0d1b14]/10 pb-3">
                <span className="font-mono text-2xl font-extrabold tracking-tight text-[#006b3f]">
                  0{item.step}
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  STEP {item.step}/5
                </span>
              </div>
              <h3 className="font-display mt-4 text-base font-extrabold leading-snug text-[#0d1b14]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="border border-[#0d1b14] bg-[#033d27] p-6 sm:p-7 text-white">
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
              <CreditCard className="h-5 w-5 text-emerald-300" aria-hidden="true" />
              {content.pvcTitle}
            </h3>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-300">
              MANDATORY
            </span>
          </div>
          <ul className="mt-5 space-y-3.5">
            {content.pvcTips.map((tip, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm leading-relaxed text-emerald-50/90"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-2 border-[#b45309] bg-[#fffbeb] p-6 sm:p-7 text-[#0d1b14]">
          <div className="flex items-center justify-between border-b border-[#b45309]/20 pb-4">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-[#0d1b14] flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-[#b45309]" aria-hidden="true" />
              {content.rightsTitle}
            </h3>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#b45309]">
              PROTECTED
            </span>
          </div>
          <ul className="mt-5 space-y-3.5">
            {content.rightsList.map((right, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm leading-relaxed text-slate-800"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]"
                  aria-hidden="true"
                />
                <span>{right}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
