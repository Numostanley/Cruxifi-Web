"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  FileSearch,
  Network,
} from "lucide-react";

import { DecorativeRing, RingIntersectionBlur } from "./decorative-ring";
import { EASE } from "./reveal";

const REVIEW_MAILTO =
  "mailto:admin@cruxifi.com?subject=Infrastructure%20review%20request";

const services = [
  {
    tag: "Start here",
    title: "Infrastructure Audit",
    icon: FileSearch,
    body: "A focused, paid review of your platform from the outside in. We map operational risk and deliver a concise executive report.",
    points: [
      "Reliability & scalability risks",
      "Security & observability gaps",
      "Prioritized recommendations",
    ],
  },
  {
    tag: "Design",
    title: "Consulting & Architecture",
    icon: Network,
    body: "We design mission-critical infrastructure around your business outcomes — reliability, scalability, observability, and resilience by default.",
    points: [
      "Architecture & system design",
      "Reliability & observability strategy",
      "Roadmap mapped to business risk",
    ],
  },
  {
    tag: "Build",
    title: "Implementation",
    icon: Blocks,
    body: "We build and harden the recommended architecture alongside your team — from event delivery to failure handling to monitoring.",
    points: [
      "Hands-on implementation",
      "Reliability & resilience hardening",
      "Success metrics & handover",
    ],
  },
];

const engagement = [
  "Infrastructure Review",
  "Discovery & Roadmap",
  "Implementation",
  "Ongoing Reliability",
];

export function ServicesSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="services"
      className="relative isolate overflow-hidden border-t border-border px-6 py-24 lg:py-32"
    >
      <DecorativeRing className="bottom-10 -left-56 h-[28rem] w-[28rem] opacity-35 md:-left-48 lg:-left-40" />
      <RingIntersectionBlur className="bottom-14 left-0 h-80 w-[22rem] -translate-x-20 opacity-70" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={reduced ? undefined : { duration: 0.55, ease: EASE }}
          className="mb-14 grid gap-6 md:grid-cols-[0.76fr_1.24fr] md:items-end"
        >
          <div>
            <p className="mb-3 font-jetbrains text-[11px] tracking-[0.24em] text-accent uppercase">
              Services
            </p>
            <h2 className="font-outfit text-3xl font-medium leading-tight text-text-1 md:text-5xl">
              How we partner.
            </h2>
          </div>
          <p className="max-w-xl font-outfit text-sm leading-7 text-text-2 md:justify-self-end">
            Beyond our products, we work directly with engineering teams to
            review, design, and build the infrastructure their business runs on
            — starting with a clear-eyed look at where the real risk lives.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={
                reduced
                  ? undefined
                  : { duration: 0.55, ease: EASE, delay: 0.05 + i * 0.08 }
              }
              className="quiet-panel group relative flex flex-col overflow-hidden rounded-xl border border-border p-7 transition-colors hover:border-accent/45"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 h-full w-px bg-accent/50 opacity-0 transition-opacity group-hover:opacity-100"
              />
              <div className="mb-6 flex items-start justify-between gap-4">
                <service.icon size={20} className="text-accent" />
                <span className="rounded-full border border-border px-2.5 py-1 font-jetbrains text-[10px] tracking-[0.16em] text-text-2 uppercase">
                  {service.tag}
                </span>
              </div>

              <h3 className="mb-3 font-outfit text-xl font-medium text-text-1">
                {service.title}
              </h3>
              <p className="mb-6 font-outfit text-sm leading-7 text-text-2">
                {service.body}
              </p>

              <ul className="mt-auto space-y-2.5">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 border-t border-border pt-2.5 font-outfit text-sm leading-6 text-text-2"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={
            reduced ? undefined : { duration: 0.55, ease: EASE, delay: 0.1 }
          }
          className="mt-14"
        >
          <p className="mb-5 font-jetbrains text-[11px] tracking-[0.2em] text-text-2 uppercase">
            How an engagement works
          </p>
          <ol className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
            {engagement.map((step, i) => (
              <li
                key={step}
                className="quiet-panel flex flex-1 items-center gap-3 rounded-xl border border-border px-4 py-3.5"
              >
                <span className="font-jetbrains text-xs text-accent">
                  0{i + 1}
                </span>
                <span className="font-outfit text-sm leading-5 text-text-1">
                  {step}
                </span>
                {i < engagement.length - 1 && (
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="ml-auto hidden shrink-0 text-text-2 sm:block"
                  />
                )}
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={
            reduced ? undefined : { duration: 0.55, ease: EASE, delay: 0.15 }
          }
          className="mt-8 flex flex-col items-start justify-between gap-5 rounded-xl border border-border bg-surface/35 p-7 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-outfit text-base font-medium text-text-1">
              We lead with value, not a pitch.
            </p>
            <p className="mt-1.5 max-w-md font-outfit text-sm leading-7 text-text-2">
              We&apos;ll review your platform and share what we find — even if we
              never work together. Prefer to build on our tools?{" "}
              <a
                href="#products"
                className="text-accent hover:underline"
              >
                See our products
              </a>
              .
            </p>
          </div>
          <a
            href={REVIEW_MAILTO}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent bg-accent px-5 py-2.5 font-outfit text-sm font-medium text-[#02071a] transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Request an infrastructure review
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
