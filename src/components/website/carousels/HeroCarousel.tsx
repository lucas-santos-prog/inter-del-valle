"use client";

import { useCallback, useEffect, useState } from "react";
import { ISlide } from "../sections/home/HomeHeroSection";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface IHeroCarouselProps {
  slides: ISlide[];
}

export default function HeroCarousel({ slides }: IHeroCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-175 overflow-hidden bg-secondary">
      {/* Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-linear-to-r from-secondary via-secondary/80 to-secondary/40" />
          <div className="absolute inset-0 bg-linear-to-t from-secondary via-transparent to-secondary/30" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-2xl"
            >
              {/* Subtitle */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 mb-6"
              >
                <span className="w-12 h-px bg-primary" />
                <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
                  {slide.subtitle}
                </span>
              </motion.div>

              {/* Title */}
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-8xl font-bold leading-[0.9] tracking-wide">
                <span className="text-white block">{slide.title}</span>
                <span className="text-white block">{slide.titleLine2}</span>
                <span className="block text-transparent [-webkit-text-stroke:1px_#ff6b00]">
                  {slide.titleLine3}
                </span>
              </h1>

              {/* Description */}
              <p className="mt-6 text-gray-light/70 text-lg font-body max-w-lg leading-relaxed">
                {slide.description}
              </p>

              {/* CTA */}
              <Link
                href={slide.cta.link}
                className="inline-flex items-center gap-3 mt-8 px-8 py-4 bg-primary text-secondary font-heading text-sm font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-secondary transition-all duration-300 group"
              >
                {slide.cta.label}
                <ChevronRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Dots */}
          <div className="flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`transition-all duration-500 ${
                  i === current
                    ? "w-12 h-1 bg-primary"
                    : "w-4 h-1 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Slide counter */}
      <div className="absolute top-1/2 right-4 sm:right-8 -translate-y-1/2 z-20">
        <span className="font-mono text-primary text-sm">
          {String(current + 1).padStart(2, "0")}
        </span>
        <span className="block w-px h-8 bg-white/20 mx-auto my-2" />
        <span className="font-mono text-white/30 text-sm">
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
