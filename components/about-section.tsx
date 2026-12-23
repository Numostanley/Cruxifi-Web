"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, GaugeCircle, ShieldCheck, Waypoints } from "lucide-react";

import { DecorativeRing, RingIntersectionBlur } from "./decorative-ring";
import { EASE } from "./reveal";

const pillars = [
  {
    title: "Reliability",
    body: "Guaranteed behavior under failure — the systems work when it matters most.",
    icon: ShieldCheck,
  },
  {
    title: "Scalability",
    body: "Architecture that holds its shape as load, data, and teams grow.",
    icon: GaugeCircle,
  },
  {
    title: "Observability",
    body: "Clear signal into what systems are doing — and why they fail.",
    icon: Activity,
  },
  {
    title: "Resilience",
    body: "Degrade gracefully, recover fast, and never lose the critical path.",
    icon: Waypoints,
  },
];

export function AboutSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-t border-border px-6 py-24 lg:py-32"
    >
      <DecorativeRing className="top-24 -right-56 h-[27rem] w-[27rem] opacity-30 md:-right-48 lg:-right-40" />
      <RingIntersectionBlur className="top-20 right-0 h-80 w-[22rem] translate-x-20 opacity-70" />

      <div className="relative z-10 mx-auto grid max-w-5xl gap-12 md:grid-cols-[0.72fr_1.28fr]">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={reduced ? undefined : { duration: 0.55, ease: EASE }}
          className="md:sticky md:top-28 md:self-start"
        >
          <p className="mb-3 font-jetbrains text-[11px] tracking-[0.24em] text-accent uppercase">
            About
          </p>
          <h2 className="font-outfit text-3xl font-medium leading-tight text-text-1 md:text-5xl">
            An infrastructure engineering company.
          </h2>
          <p className="mt-5 max-w-sm font-outfit text-sm leading-7 text-text-2">
            Cruxifi Labs designs and builds the mission-critical software
            infrastructure modern companies depend on — engineered for
            reliability, scalability, observability, and resilience.
          </p>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={
            reduced ? undefined : { duration: 0.55, ease: EASE, delay: 0.1 }
          }
          className="flex flex-col gap-10"
        >
          <div className="space-y-5 font-outfit text-sm leading-7 text-text-2">
            <p>
              The hardest problems in software are usually the most critical
              ones — event delivery, failure debugging, and the reliability of
              the systems a business runs on. We focus on exactly these, with
              simplicity, clarity, and performance.
            </p>
            <p>
              We work in two ways. We{" "}
              <span className="text-text-1">build our own products</span>:
              FirmHook for developers, and Okubo for everyday money. And we{" "}
              <span className="text-text-1">partner with engineering teams</span>{" "}
              — reviewing, architecting, and implementing the systems they can&apos;t
              afford to lose. Both are built on the same foundation.
            </p>
          </div>

          <div>
            <p className="mb-5 font-jetbrains text-[11px] tracking-[0.2em] text-text-2 uppercase">
              What we engineer for
            </p>
            <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="quiet-panel flex flex-col gap-3 p-6"
                >
                  <pillar.icon size={18} className="text-accent" />
                  <h3 className="font-outfit text-base font-medium text-text-1">
                    {pillar.title}
                  </h3>
                  <p className="font-outfit text-sm leading-6 text-text-2">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
