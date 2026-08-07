"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

export type ScrollRailProps = {
  children: ReactNode;
  /**
   * Below this width the rail degrades to native horizontal scrolling, which
   * feels better on touch than a hijacked pin.
   */
  minWidth?: number;
  showProgress?: boolean;
  className?: string;
  trackClassName?: string;
};

export function ScrollRail({
  children,
  minWidth = 1024,
  showProgress = true,
  className = "",
  trackClassName = "",
}: ScrollRailProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add(`(min-width: ${minWidth}px) and (prefers-reduced-motion: no-preference)`, () => {
      // Scroll drives the track only while this effect is live. Whenever it is
      // not, the viewport stays natively scrollable so no card is unreachable.
      viewport.classList.replace("overflow-x-auto", "overflow-x-hidden");
      progressTrackRef.current?.classList.remove("hidden");

      // RTL lays the track out from the right edge, so it overflows the other
      // way and has to travel in the opposite direction.
      const sign = getComputedStyle(viewport).direction === "rtl" ? 1 : -1;
      const travel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      gsap.to(track, {
        x: () => sign * travel(),
        ease: "none",
        scrollTrigger: {
          trigger: viewport,
          start: "center center",
          end: () => `+=${travel()}`,
          pin: true,
          // Pin by translating rather than position:fixed so an animated
          // ancestor transform (page transitions) cannot break the pin.
          pinType: "transform",
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      return () => {
        viewport.classList.replace("overflow-x-hidden", "overflow-x-auto");
        progressTrackRef.current?.classList.add("hidden");
      };
    });

    return () => mm.revert();
  }, [minWidth]);

  return (
    <div className={className}>
      <div ref={viewportRef} className="overflow-x-auto overflow-y-hidden">
        <div ref={trackRef} className={`flex w-max will-change-transform ${trackClassName}`}>
          {children}
        </div>
      </div>

      {showProgress ? (
        <div ref={progressTrackRef} aria-hidden className="mt-12 hidden h-px w-full bg-line">
          <span
            ref={progressRef}
            className="block h-px origin-right scale-x-0 bg-gold ltr:origin-left"
          />
        </div>
      ) : null}
    </div>
  );
}
