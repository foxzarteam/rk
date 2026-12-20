"use client";

import { useEffect, useState } from "react";

import Text from "@/ui/text";

const DAY_MS = 24 * 60 * 60 * 1000;
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

/** Time left until the next midnight in India, so the offer restarts every day. */
function timeUntilNextMidnight(now = Date.now()): Remaining {
  const istNow = now + IST_OFFSET_MS;
  const nextMidnight = (Math.floor(istNow / DAY_MS) + 1) * DAY_MS;
  const totalSeconds = Math.max(0, Math.ceil((nextMidnight - istNow) / 1000));

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function CountdownUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="w-fit">
      <div className="flex h-12 w-12 items-center justify-center bg-white sm:h-[60px] sm:w-[60px] lg:h-11 lg:w-11 xl:h-[52px] xl:w-[52px]">
        <Text
          size="3xl"
          weight={500}
          family="poppins"
          color="black/800"
          className="tabular-nums lg:text-2xl xl:text-[28px]"
        >
          {value}
        </Text>
      </div>
      <Text size="xs" color="black/800" className="text-center">
        {label}
      </Text>
    </div>
  );
}

export default function OfferCountdown() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(timeUntilNextMidnight());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: remaining ? pad(remaining.days) : "--" },
    { label: "Hours", value: remaining ? pad(remaining.hours) : "--" },
    { label: "Minutes", value: remaining ? pad(remaining.minutes) : "--" },
    { label: "Seconds", value: remaining ? pad(remaining.seconds) : "--" },
  ];

  return (
    <div
      className="flex flex-wrap gap-3 sm:gap-4 lg:gap-3"
      role="timer"
      aria-live="off"
      aria-label={
        remaining
          ? `Offer expires in ${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds`
          : "Offer expires in"
      }
    >
      {units.map((unit) => (
        <CountdownUnit key={unit.label} value={unit.value} label={unit.label} />
      ))}
    </div>
  );
}
