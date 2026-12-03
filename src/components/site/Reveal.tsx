import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** "fade" lifts content in; "image" wipes a photo in from the bottom. */
  variant?: "fade" | "image";
  delayMs?: number;
};

export function Reveal({ children, className, variant = "fade", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const style = delayMs ? { transitionDelay: `${delayMs}ms` } : undefined;

  // A fully clipped element never counts as intersecting, so the image variant
  // observes an unclipped wrapper and clips the inner box.
  if (variant === "image") {
    return (
      <div ref={ref} className={className}>
        <div data-visible={visible} style={style} className="image-reveal size-full">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} data-visible={visible} style={style} className={cn("reveal", className)}>
      {children}
    </div>
  );
}
