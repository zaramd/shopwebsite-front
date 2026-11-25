"use client";

import { useEffect, useState } from "react";

type FormatTyp = "DHM" | "HMS" | "MS";
interface PropsInterface {
  targetDate: string | number | Date;
  className?: string;
  onComplete?: () => void;
  format?: FormatTyp;
}

const pad = (n: number) => String(n).padStart(2, "0");

const getRemaining = (target: number) => {
  const diff = Math.max(0, target - Date.now());
  //   turn ms to s
  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    finished: diff === 0,
  };
};
const CountDown = ({
  targetDate,
  className,
  onComplete,
  format = "DHM",
}: PropsInterface) => {
  const target = new Date(targetDate).getTime();
  const [time, setTime] = useState<ReturnType<typeof getRemaining> | null>(
    null,
  );
  useEffect(() => {
    const tick = () => {
      const remaining = getRemaining(target);
      setTime(remaining);
      if (remaining.finished) {
        clearInterval(id);
        onComplete?.();
      }
    };

    const id = setInterval(tick, 1000);
    tick();

    return () => clearInterval(id);
  }, [target, onComplete]);

  if (!time) {
    return (
      <span className={className}>-- : -- {format !== "MS" && ": --"}</span>
    );
  }

  return (
    <span className={className} dir="ltr">
      {time.days > 0 && format == "DHM" && `${time.days} days `}
      {format !== "MS" && pad(time.hours) + ":"}
      {pad(time.minutes)}:{pad(time.seconds)}
    </span>
  );
};

export default CountDown;
