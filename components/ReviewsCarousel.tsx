"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { reviews } from "@/lib/site-data";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";
import { cn } from "@/lib/utils";

export function ReviewsCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef(0);
  const [currentIndex, setCurrentIndex] = useState<number>(reviews.length);
  const [cardStep, setCardStep] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoopResetting, setIsLoopResetting] = useState(false);
  const renderedReviews = useMemo(() => [...reviews, ...reviews, ...reviews], []);

  const realIndex = ((currentIndex - reviews.length) % reviews.length + reviews.length) % reviews.length;

  const measureCards = useCallback(() => {
    const track = trackRef.current;
    const firstCard = track?.querySelector<HTMLElement>("[data-review-card]");
    if (!track || !firstCard) return;

    const styles = window.getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 16;
    setCardStep(firstCard.getBoundingClientRect().width + gap);
  }, []);

  useEffect(() => {
    measureCards();
    window.addEventListener("resize", measureCards);
    return () => window.removeEventListener("resize", measureCards);
  }, [measureCards]);

  useEffect(() => {
    if (currentIndex >= reviews.length * 2) {
      const id = window.setTimeout(() => {
        setIsLoopResetting(true);
        setCurrentIndex((index) => index - reviews.length);
        window.requestAnimationFrame(() => setIsLoopResetting(false));
      }, 300);
      return () => window.clearTimeout(id);
    }

    if (currentIndex < reviews.length) {
      const id = window.setTimeout(() => {
        setIsLoopResetting(true);
        setCurrentIndex((index) => index + reviews.length);
        window.requestAnimationFrame(() => setIsLoopResetting(false));
      }, 300);
      return () => window.clearTimeout(id);
    }

    return undefined;
  }, [currentIndex]);

  const goToReview = (index: number) => {
    setDragDelta(0);
    setCurrentIndex(index);
  };

  const moveReview = (direction: number) => {
    goToReview(currentIndex + direction);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = event.clientX;
    setDragDelta(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragDelta(event.clientX - dragStartRef.current);
  };

  const finishDrag = () => {
    if (!isDragging) return;
    const direction = Math.abs(dragDelta) > 50 ? (dragDelta < 0 ? 1 : -1) : 0;
    setIsDragging(false);
    setDragDelta(0);
    goToReview(currentIndex + direction);
  };

  return (
    <div className="rounded-lg bg-white p-4 shadow-service" aria-label="客户评价轮播">
      <div className="overflow-hidden rounded-lg bg-soft">
        <div
          ref={trackRef}
          className={cn(
            "flex touch-pan-y gap-4 py-4",
            isDragging || isLoopResetting
              ? "cursor-grabbing transition-none"
              : "cursor-grab transition-transform duration-300 ease-out"
          )}
          style={{ transform: `translate3d(${-currentIndex * cardStep + dragDelta}px, 0, 0)` }}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={() => {
            setIsDragging(false);
            setDragDelta(0);
          }}
        >
          {renderedReviews.map((review, index) => (
            <article
              data-review-card
              aria-hidden={index < reviews.length || index >= reviews.length * 2}
              className={cn(
                "min-w-[calc(100%-32px)] rounded-lg bg-white p-7 shadow-soft transition duration-200",
                index === currentIndex ? "scale-100 opacity-100" : "scale-[0.98] opacity-75"
              )}
              key={`${review.name}-${index}`}
            >
              <div className="flex items-start justify-between gap-4 max-sm:flex-col max-sm:gap-2">
                <h3 className="m-0 text-[19px] font-extrabold text-text">{review.name}</h3>
                <span
                  className="inline-flex items-center gap-1 rounded-full bg-[#fff7dd] px-3 py-1.5 text-yellow shadow-[0_8px_18px_rgba(255,209,102,0.22)]"
                  aria-label="五星评价"
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <svg
                      key={starIndex}
                      className="h-5 w-5 drop-shadow-[0_2px_3px_rgba(228,163,26,0.25)]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="m12 2.8 2.78 5.63 6.22.9-4.5 4.39 1.06 6.19L12 17l-5.56 2.91 1.06-6.19L3 9.33l6.22-.9L12 2.8Z" />
                    </svg>
                  ))}
                </span>
              </div>
              <p className="mt-5 text-lg leading-8 text-muted">{review.body}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex gap-2" aria-label="评价分页">
          {reviews.map((review, index) => (
            <button
              aria-label={`查看第 ${index + 1} 条评价`}
              className={cn(
                "h-2.5 w-2.5 rounded-full transition",
                index === realIndex ? "w-7 bg-teal" : "bg-line hover:bg-teal/45"
              )}
              key={review.name}
              type="button"
              onClick={() => goToReview(reviews.length + index)}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-white text-teal transition hover:-translate-y-0.5 hover:shadow-soft"
            type="button"
            aria-label="上一条评价"
            onClick={() => moveReview(-1)}
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-white text-teal transition hover:-translate-y-0.5 hover:shadow-soft"
            type="button"
            aria-label="下一条评价"
            onClick={() => moveReview(1)}
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
