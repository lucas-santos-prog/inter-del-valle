"use client";

import React, { useState, useEffect } from "react";

export default function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculate = () => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { value: timeLeft.days, label: "Dias" },
    { value: timeLeft.hours, label: "Horas" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Seg" },
  ];

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      {units.map((unit, i) => (
        <React.Fragment key={unit.label}>
          <div className="text-center">
            <div className="w-16 sm:w-20 h-16 sm:h-20 flex items-center justify-center bg-navy border border-orange/20">
              <span className="font-heading text-2xl sm:text-3xl font-bold text-orange">
                {String(unit.value).padStart(2, "0")}
              </span>
            </div>
            <span className="font-mono text-gray-light/30 text-[9px] tracking-wider uppercase mt-2 block">
              {unit.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span className="font-heading text-2xl text-orange/30 mb-4">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
