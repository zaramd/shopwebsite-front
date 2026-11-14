"use client";
import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface PropsInterface {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const DURATION = 300;
const ModalLayout = ({ isOpen, onClose, children }: PropsInterface) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      const id = requestAnimationFrame(() =>
        requestAnimationFrame(() => setIsVisible(true)),
      );
      return () => cancelAnimationFrame(id);
    }
    setIsVisible(false);
    const timer = setTimeout(() => setIsMounted(false), DURATION);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isMounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMounted]);

  if (!isMounted) return null;
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className={`fixed inset-0 z-50 w-full h-full flex items-center justify-center bg-black/90 transition-opacity duration-300 ease-out
         ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>,
    document.body,
  );
};

export default ModalLayout;
