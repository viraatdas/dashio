"use client";

import { motion, type Variants } from "framer-motion";
import FlipClock from "@/components/FlipClock";
import DateGreeting from "@/components/DateGreeting";
import CalendarPanel from "@/components/CalendarPanel";
import NewsPanel from "@/components/NewsPanel";
import HackerNews from "@/components/HackerNews";
import TimerWidget from "@/components/TimerWidget";
import CalendarHint from "@/components/CalendarHint";
import WeatherScene from "@/components/WeatherScene";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const popUp: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

const stagger: Variants = {
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const fadeSlide: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

export default function Dashboard() {
  return (
    <div className="snap-container">
      {/* Page 1: Clock + Weather */}
      <section className="snap-page bg-black items-center justify-center relative overflow-hidden">
        {/* Animated weather background */}
        <WeatherScene />

        {/* Clock content — nudged up to visually center with weather bar */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.5 }}
          variants={stagger}
          className="flex flex-col items-center relative z-10 -mt-28"
        >
          <motion.div variants={fadeSlide} className="mb-8">
            <DateGreeting />
          </motion.div>
          <motion.div variants={popUp}>
            <FlipClock />
          </motion.div>
        </motion.div>

        {/* Bottom-right event count */}
        <div className="absolute bottom-8 right-10 z-10">
          <CalendarHint />
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 scroll-hint z-10">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-neutral-600"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* Page 2: Calendar */}
      <section className="snap-page bg-black flex-col items-center justify-center px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.5 }}
          variants={popUp}
          className="w-full max-w-md"
        >
          <CalendarPanel />
        </motion.div>
      </section>

      {/* Page 3: News & HN */}
      <section className="snap-page bg-black flex-col items-center justify-center px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={stagger}
          className="w-full max-w-4xl grid grid-cols-2 gap-12"
        >
          <motion.div variants={popUp}>
            <NewsPanel />
          </motion.div>
          <motion.div variants={popUp}>
            <HackerNews />
          </motion.div>
        </motion.div>
      </section>

      {/* Page 4: Stopwatch & Timer */}
      <section className="snap-page bg-black flex-col items-center justify-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.5 }}
          variants={popUp}
        >
          <TimerWidget />
        </motion.div>
      </section>
    </div>
  );
}
