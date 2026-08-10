import { useEffect, useState } from "react";

export interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeCountdown(target: number): CountdownValue {
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isComplete: false };
}

/** Counts down to the next occurrence of `dateStr` (YYYY-MM-DD), rolling to next year if it has already passed. */
export function useCountdown(dateStr: string) {
  const [value, setValue] = useState<CountdownValue>(() => computeCountdown(getTarget(dateStr)));

  useEffect(() => {
    const target = getTarget(dateStr);
    setValue(computeCountdown(target));
    const interval = setInterval(() => {
      setValue(computeCountdown(target));
    }, 1000);
    return () => clearInterval(interval);
  }, [dateStr]);

  return value;
}

function getTarget(dateStr: string): number {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return Date.now() + 1000 * 60 * 60 * 24 * 365;
  }
  const now = new Date();
  const target = new Date(parsed);
  target.setFullYear(now.getFullYear());
  if (target.getTime() < now.getTime() - 1000 * 60 * 60 * 24) {
    target.setFullYear(now.getFullYear() + 1);
  }
  return target.getTime();
}
