"use client";

import { ReactNode, useEffect, useRef } from "react";
import ArrowDownIcon from "../icons/ArrowDownIcon";

interface PropsInterface {
  summary: string;
  className?: string;
  children: ReactNode;
}
const Dropdown = ({ summary, className = "", children }: PropsInterface) => {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeDropdown = () => ref.current?.removeAttribute("open");

    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        closeDropdown();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key == "Escape") closeDropdown();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details
      ref={ref}
      className={`group relative ${className}`}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a"))
          ref.current?.removeAttribute("open");
      }}
    >
      <summary
        className="cursor-pointer flex items-center justify-between p-2.5 rounded-md list-none [&::-webkit-details-marker]:hidden bg-text-white
       text-text-black transition-all group-open:text-text-white group-open:bg-main-trinity group-open:rounded-b-none"
      >
        <span className="font-normal text-lg leading-[61%]">{summary}</span>
        <span className="shrink-0 group-open:rotate-180">
          <ArrowDownIcon />
        </span>
      </summary>
      <ul className="absolute z-1 inset-x-0 top-full opacity-0 transition-all group-open:opacity-100 p-2.5 bg-main-trinity rounded-b-md divide-y-2 divide-text-white">
        {children}
      </ul>
    </details>
  );
};

export default Dropdown;
