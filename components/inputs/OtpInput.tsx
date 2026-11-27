import { useField } from "formik";
import {
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";

interface PropsInterface {
  length: number;
  onComplete?: (code: string) => void;
  name: string;
}
const OtpInput = ({ name, length, onComplete }: PropsInterface) => {
  const [values, setValues] = useState(Array(length).fill(""));
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [, , helper] = useField(name);

  const fill = (start: number, raw: string) => {
    const digits = raw;
    if (!digits) return;

    const next = [...values];
    for (let i = 0; i < digits.length && start + i < length; i++) {
      next[start + i] = digits[i];
    }
    setValues(next);
    helper.setValue(next.join(""));
    refs.current[Math.min(start + digits.length, length - 1)]?.focus();
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Backspace") return;
    if (values[i]) {
      const next = [...values];
      next[i] = "";
      setValues(next);
    } else if (i > 0) {
      refs.current[i - 1]?.focus();
    }
  };

  const handlePaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    fill(i, e.clipboardData.getData("text"));
  };

  return (
    <div className="flex items-between gap-2.5 md:gap-5">
      {values.map((value, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={value}
          onChange={(e) => fill(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={(e) => handlePaste(i, e)}
          onFocus={(e) => e.target.select()}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={length}
          aria-label={`Digit ${i + 1}`}
          className="size-12 md:size-14 rounded-md border border-gray bg-gray text-center text-lg outline-none focus:border-blue-500"
        />
      ))}
    </div>
  );
};

export default OtpInput;
