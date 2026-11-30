"use client";

import { useState } from "react";
import type { RatingStar } from "@/lib/reviews";

const STAR_VALUES: readonly RatingStar[] = [1, 2, 3, 4, 5];

const SIZE_MAP = {
  sm: 14,
  md: 17,
  lg: 22,
} as const;

function StarSvg({
  size,
  filled,
}: {
  size: number;
  filled: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "#f59e0b" : "#f5e8da"}
      stroke="#212121"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5" />
    </svg>
  );
}

/** Accessible read-only 5-star visual rating indicator. */
export function StarRating({
  rating,
  size = "md",
  className = "",
}: {
  rating: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const px = SIZE_MAP[size];
  const rounded = Math.round(rating);
  return (
    <span
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
      className={`inline-flex items-center gap-0.5 ${className}`}
    >
      {STAR_VALUES.map((star) => (
        <StarSvg key={star} size={px} filled={star <= rounded} />
      ))}
    </span>
  );
}

/** Interactive 1-to-5 star selector for review submission and editing forms. */
export function StarRatingInput({
  value,
  onChange,
  size = "lg",
}: {
  value: RatingStar;
  onChange: (next: RatingStar) => void;
  size?: "md" | "lg";
}) {
  const [hovered, setHovered] = useState<RatingStar | null>(null);
  const active = hovered ?? value;
  const px = SIZE_MAP[size];

  return (
    <div
      role="radiogroup"
      aria-label="Star rating"
      className="inline-flex items-center gap-1"
      onMouseLeave={() => setHovered(null)}
    >
      {STAR_VALUES.map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} star${star === 1 ? "" : "s"}`}
          onMouseEnter={() => setHovered(star)}
          onClick={() => onChange(star)}
          className="cursor-pointer rounded-md p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-ink"
        >
          <StarSvg size={px} filled={star <= active} />
        </button>
      ))}
    </div>
  );
}
