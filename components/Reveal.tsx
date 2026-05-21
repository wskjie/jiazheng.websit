"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
};

export function Reveal({ children, className, as: Component = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (Component === "article") {
    return (
      <article ref={(node) => { ref.current = node; }} className={cn("reveal", className)}>
        {children}
      </article>
    );
  }

  return (
    <div ref={(node) => { ref.current = node; }} className={cn("reveal", className)}>
      {children}
    </div>
  );
}
