import { Dithering } from "@paper-design/shaders-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function Background() {
  const isDark = useMediaQuery("(prefers-color-scheme: dark)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const colorFront = isDark ? "#202020" : "#f0f0f0";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed -inset-px -z-10 touch-none overflow-hidden ${
        isDark ? "bg-black" : "bg-white"
      }`}
    >
      <Dithering
        width="100%"
        height="100%"
        colorBack="#00000000"
        colorFront={colorFront}
        shape="warp"
        speed={prefersReducedMotion ? 0 : 1}
      />
    </div>
  );
}
