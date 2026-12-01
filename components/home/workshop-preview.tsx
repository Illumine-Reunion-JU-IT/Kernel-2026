"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { CROPS, cropStyle } from "@/lib/poster";

const LUMA_URL = "https://luma.com/yfyotcbg";
const GFORM_URL = "https://forms.gle/Np2YvRYaWeqBodT3A";

const WORKSHOP_HIGHLIGHTS = [
  {
    num: "01",
    title: "React & AI in Production",
    detail:
      "Talks and insights from developers building with React and AI in real-world projects.",
  },
  {
    num: "02",
    title: "Performance & Best Practices",
    detail:
      "Deep-dive discussions on React architecture, performance optimization, and modern dev tooling.",
  },
  {
    num: "03",
    title: "Open Source & Networking",
    detail:
      "Connect with developers, students, and founders, plus Hacktoberfest-inspired open-source collaboration.",
  },
];

const WORKSHOP_SPECS = [
  { label: "Date", value: "19th Dec 2026" },
  { label: "Time", value: "10:00 AM – 12:00 Noon IST" },
  { label: "Venue", value: "JU Salt Lake Campus (LB Block)" },
  { label: "Format", value: "Offline Meetup & Workshop" },
];

const HOSTS = [
  "React Kolkata",
  "Arindam Majumder",
  "Sulagna",
  "Himadri Mandal",
  "Arpan Kumar Dandapat",
  "Saptarshi Sau",
];

export function WorkshopPreview() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        wide: "(min-width: 768px)",
      },
      (ctx) => {
        const { motion } = ctx.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;

        gsap.fromTo(
          "[data-ws-bar]",
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "top 20%",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          "[data-ws-statue]",
          { yPercent: 18, rotate: 6 },
          {
            yPercent: -14,
            rotate: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          "[data-ws-panel]",
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 78%", once: true },
          }
        );
      }
    );
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="workshop"
      aria-labelledby="workshop-title"
      className="relative overflow-hidden bg-void py-section border-t border-sand/10"
    >
      {/* Architectural red bar + poster collage accent matching KERNEL's visual system */}
      <span
        aria-hidden
        data-ws-bar
        className="absolute right-[14%] top-0 h-[52%] w-[6vw] bg-signal"
      />
      <div
        aria-hidden
        data-ws-statue
        className="pointer-events-none absolute -right-[5vw] top-[8%] w-[30vw] min-w-48 opacity-30 grayscale shard-b"
        style={cropStyle(CROPS.statue)}
      />
      <div
        aria-hidden
        className="halftone pointer-events-none absolute -left-8 bottom-0 h-80 w-80 opacity-25"
      />

      <div className="container relative">
        {/* Editorial header */}
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-sand-dim">
          <span className="slashes" />
          Official Workshop &amp; Community Meetup
        </p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="workshop-title"
            className="display max-w-4xl text-[clamp(2.8rem,7vw,6.4rem)]"
          >
            Code, Connect <span className="outline-text">&amp; Create</span>
          </h2>
          <p className="max-w-md font-mono text-xs leading-relaxed text-sand-dim">
            React Kolkata × Jadavpur University at KERNEL 1.0. Talks on React
            and AI in real-world projects, performance optimization, and
            open-source collaboration.
          </p>
        </div>

        {/* 12-column balanced showcase */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left 7 cols: Full Workshop Dossier */}
          <div
            data-ws-panel
            className="group relative flex flex-col justify-between overflow-hidden border border-sand/20 bg-forest/90 p-7 sm:p-9 shard-a lg:col-span-7"
          >
            {/* Subtle grid lines inside dossier */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #e9dfc5 1px, transparent 1px), linear-gradient(to bottom, #e9dfc5 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Top status strip */}
            <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-sand/15 pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 bg-signal px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-void">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-void animate-pulse"
                  />
                  Registrations Open
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-sand-dim">
                  KERNEL 1.0 × REACT KOLKATA
                </span>
              </div>
              <span
                aria-hidden
                className="condensed text-3xl leading-none text-sand/30"
              >
                W/01
              </span>
            </div>

            {/* Main content */}
            <div className="relative my-6 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-signal">
                  /// Featured Session
                </p>
                <h3 className="display mt-2 text-[clamp(1.9rem,3.8vw,3.1rem)] text-sand">
                  React Kolkata <span className="outline-text">× JU</span>
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-sand-dim sm:text-base">
                  Join developers, students, and founders for a high-energy
                  morning of React engineering, AI workflows, and community
                  building at Jadavpur University&apos;s Salt Lake Campus.
                </p>
              </div>

              {/* 2x2 Spec readout table */}
              <dl className="grid grid-cols-1 gap-px border border-sand/15 bg-sand/15 sm:grid-cols-2">
                {WORKSHOP_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-void/90 px-4 py-3 transition-colors group-hover:bg-void"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-sand-dim/70">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-sand">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* What You'll Get */}
              <div className="border-t border-sand/15 pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-sand-dim">
                  <span className="slashes" />
                  What You&apos;ll Get
                </p>
                <ul className="mt-4 divide-y divide-sand/10">
                  {WORKSHOP_HIGHLIGHTS.map((item) => (
                    <li key={item.num} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-start gap-4">
                        <span className="condensed text-xl leading-none text-signal">
                          {item.num}
                        </span>
                        <div>
                          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-sand">
                            {item.title}
                          </h4>
                          <p className="mt-0.5 text-xs leading-relaxed text-sand-dim">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom hosts bar + signature corner triangle */}
            <div className="relative border-t border-sand/15 pt-4 pr-10">
              <span className="font-mono text-[11px] uppercase tracking-wider text-sand-dim">
                Hosted by: {HOSTS.join(" · ")}
              </span>
            </div>

            <span
              aria-hidden
              className="absolute bottom-0 right-0 h-11 w-11 bg-signal [clip-path:polygon(100%_0,100%_100%,0_100%)]"
            />
          </div>

          {/* Right 5 cols: Partner Visual + Mandatory Dual Registration (flush height, no awkward gap) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Card 1: React Kolkata Studio Visual */}
            <div
              data-ws-panel
              className="relative overflow-hidden border border-sand/20 bg-black p-6 sm:p-8"
            >
              {/* Corner ticks */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-3 top-3 font-mono text-xs text-sand/30"
              >
                +
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute right-3 top-3 font-mono text-xs text-signal/60"
              >
                +
              </span>

              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-sand-dim">
                <span>/// Community Partner</span>
                <span className="text-signal">19 DEC · 10 AM</span>
              </div>

              <div className="relative my-5 aspect-[16/7] w-full">
                <Image
                  src="/images/workshop/react-kolkata.jpg"
                  alt="React Kolkata official logo"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 90vw, 38vw"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-widest text-sand/60">
                <span>React Kolkata</span>
                <span>JU Salt Lake Campus</span>
              </div>
            </div>

            {/* Card 2: Mandatory Dual Registration (stretches cleanly to match left column) */}
            <div
              data-ws-panel
              className="relative flex flex-1 flex-col justify-between border border-signal/50 bg-forest/90 p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-sand/15 pb-4">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-sand">
                    <span className="slashes" />
                    Registration
                  </p>
                  <span className="bg-signal px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-void">
                    Both Mandatory
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-sand-dim">
                  To confirm your seat for the{" "}
                  <span className="font-semibold text-sand">
                    React Kolkata × JU
                  </span>{" "}
                  workshop, you must complete{" "}
                  <span className="font-semibold text-sand">
                    both Luma RSVP and the Google Form
                  </span>
                  .
                </p>

                <div className="mt-5 space-y-2.5 border-l-2 border-signal/60 pl-4 font-mono text-xs text-sand-dim">
                  <p>
                    <span className="font-bold text-sand">STEP 01:</span> RSVP on
                    the official Luma event page
                  </p>
                  <p>
                    <span className="font-bold text-sand">STEP 02:</span> Submit
                    your attendee details via Google Form
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={LUMA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kbtn kbtn-primary w-full justify-between"
                >
                  <span className="kbtn-label">01. Register on Luma</span>
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href={GFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kbtn kbtn-secondary w-full justify-between"
                >
                  <span className="kbtn-label">02. Fill Google Form</span>
                  <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
