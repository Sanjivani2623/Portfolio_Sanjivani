"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Mouse } from "lucide-react";
import { profile } from "@/data/profile";
import CountUp from "./CountUp";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-32">
      {/* decorative background */}
      <div className="orb -right-24 top-24 h-[28rem] w-[28rem] md:h-[34rem] md:w-[34rem]" />
      <div className="ring -right-40 top-8 h-[44rem] w-[44rem]" />
      <div className="orb -bottom-40 -left-32 h-80 w-80 opacity-70" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p variants={fadeUp} custom={0} initial="hidden" animate="show" className="eyebrow">
            {profile.role}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="mt-4 text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.headline[0]}
            <br />
            <span className="text-accent">{profile.headline[1]}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-md text-base leading-relaxed text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowUpRight size={16} />
            </a>
            <a href={profile.resume} download className="btn-ghost">
              Download Resume <Download size={16} />
            </a>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            custom={4}
            initial="hidden"
            animate="show"
            className="mt-12 grid max-w-md grid-cols-4 gap-4 border-t border-line pt-6"
          >
            {profile.stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-[11px] leading-tight text-muted">{s.label}</dt>
                <dd className="text-2xl font-semibold text-fg">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-line bg-surface">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 768px) 24rem, 90vw"
              className="object-cover object-top grayscale contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/50 via-transparent to-transparent mix-blend-soft-light" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
          </div>
          <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rotate-90 whitespace-nowrap text-[11px] tracking-[0.3em] text-muted lg:block">
            {profile.name.toUpperCase()}
          </span>
        </motion.div>
      </div>

      <a
        href="#experience"
        className="relative mx-auto mt-14 flex w-fit items-center gap-3 text-xs text-muted transition hover:text-accent"
      >
        <Mouse size={20} /> Scroll to explore
      </a>
    </section>
  );
}
