import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const DEFAULT_TEXT = "work in progress...";
const TYPE_SPEED_MS = 100;
const DELETE_SPEED_MS = 40;
const HOLD_COMPLETE_MS = 2000;
const HOLD_EMPTY_MS = 500;

interface WIPProps {
  text?: string;
}

export default function WIP({ text = DEFAULT_TEXT }: WIPProps) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let timer: ReturnType<typeof window.setTimeout>;

    if (!isDeleting && displayText === text) {
      timer = window.setTimeout(() => setIsDeleting(true), HOLD_COMPLETE_MS);
    } else if (isDeleting && displayText === "") {
      timer = window.setTimeout(() => setIsDeleting(false), HOLD_EMPTY_MS);
    } else {
      const delay = isDeleting ? DELETE_SPEED_MS : TYPE_SPEED_MS;
      timer = window.setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting ? prev.slice(0, -1) : text.substring(0, prev.length + 1),
        );
      }, delay);
    }

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, prefersReducedMotion, text]);

  const visibleText = prefersReducedMotion ? text : displayText;

  return (
    <h1 className="font-mono text-xl" aria-label={text}>
      <span aria-hidden="true">{visibleText}</span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-gray-400 align-middle"
        />
      )}
    </h1>
  );
}
