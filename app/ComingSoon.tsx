'use client';

import { useState, useEffect } from "react";

const targetDate = new Date("2026-02-01T00:00:00");
const khmerText = "មកដល់ឆាប់ៗ";
const englishText = "Coming Soon";

function calculateTimeLeft() {
  const now = new Date();
  const difference = targetDate.getTime() - now.getTime();
  if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor(
    (difference % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

export default function ComingSoon() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [isKhmer, setIsKhmer] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsKhmer((prev) => !prev);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center justify-center text-center px-16">
        <div className="relative mb-8">
          <h1
            className={`text-4xl font-bold text-black dark:text-zinc-50 transition-opacity duration-1000 ${
              isKhmer ? "opacity-100" : "opacity-0"
            }`}
          >
            {khmerText}
          </h1>
          <h1
            className={`absolute inset-0 text-4xl font-bold text-black dark:text-zinc-50 transition-opacity duration-1000 ${
              !isKhmer ? "opacity-100" : "opacity-0"
            }`}
          >
            {englishText}
          </h1>
        </div>
        <div className="text-lg text-zinc-600 dark:text-zinc-400">
          <p>Time Left:</p>
          <p className="font-mono text-2xl">
            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m{" "}
            {timeLeft.seconds}s
          </p>
        </div>
      </main>
    </div>
  );
}
