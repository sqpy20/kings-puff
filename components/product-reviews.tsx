"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useMemo, useState } from "react";
import { isOptimizableImage } from "@/lib/media";
import {
  type PublicReview,
  type RatingStar,
  type ReviewSummary,
  formatReviewDate,
} from "@/lib/reviews";
import Pagination, { paginateItems } from "./pagination";
import { StarRating, StarRatingInput } from "./star-rating";

const STARS_DESC: readonly RatingStar[] = [5, 4, 3, 2, 1];
const REVIEWS_PER_PAGE = 6;

const fieldCls =
  "mt-1.5 block w-full rounded-xl border-2 border-ink bg-white px-4 py-2.5 text-[15px] font-medium placeholder:text-ink/50 focus-visible:outline-2 focus-visible:outline-ink";

type ProductReviewsProps = {
  id?: string;
  reviews: PublicReview[];
  summary: ReviewSummary;
  /** Defined on single-product pages (`/products/[id]`). */
  productId?: string;
  productName?: string;
  /** Defined on catalog / collection pages (`/shop`, `/shop/[category]`). */
  reviewableProducts?: { id: string; name: string }[];
  categoryLabel?: string;
};

export default function ProductReviews({
  id = "reviews",
  reviews,
  summary,
  productId,
  productName,
  reviewableProducts = [],
  categoryLabel,
}: ProductReviewsProps) {
  const isSingleProduct = Boolean(productId);
  const [selectedStar, setSelectedStar] = useState<RatingStar | null>(null);
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);

  const [targetProductId, setTargetProductId] = useState(
    productId ?? reviewableProducts[0]?.id ?? "",
  );
  const [rating, setRating] = useState<RatingStar>(5);
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  const filteredReviews = useMemo(() => {
    if (selectedStar === null) return reviews;
    return reviews.filter((r) => r.rating === selectedStar);
  }, [reviews, selectedStar]);

  const { items: visibleReviews, safePage } = paginateItems(
    filteredReviews,
    page,
    REVIEWS_PER_PAGE,
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitState(null);

    const chosenProductId = productId ?? targetProductId;
    if (!chosenProductId) {
      setSubmitState({
        kind: "error",
        text: "Please select a product to review.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: chosenProductId,
          authorName,
          authorEmail,
          rating,
          title,
          body,
          website,
        }),
      });
      const json = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setSubmitState({
          kind: "error",
          text: json.error ?? "Unable to submit your review right now.",
        });
        return;
      }

      setAuthorName("");
      setAuthorEmail("");
      setTitle("");
      setBody("");
      setRating(5);
      setSubmitState({
        kind: "success",
        text:
          json.message ??
          "Thank you! Your review has been submitted and is awaiting moderation.",
      });
    } catch {
      setSubmitState({
        kind: "error",
        text: "Network error submitting review. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const heading = isSingleProduct
    ? `Customer reviews for ${productName ?? "this product"}`
    : categoryLabel
      ? `${categoryLabel} customer reviews`
      : "Customer reviews across our UK range";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mt-14 scroll-mt-24 rounded-[28px] border-2 border-ink bg-white p-6 shadow-[5px_5px_0_var(--color-ink)] sm:p-8 lg:mt-20 lg:rounded-[34px] lg:p-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-6">
        <div>
          <p className="inline-flex h-7 items-center rounded-full bg-lime px-3 text-[11px] font-extrabold tracking-[0.1em] text-ink uppercase">
            Verified UK feedback
          </p>
          <h2
            id={`${id}-heading`}
            className="mt-3 text-[26px] leading-[1.15] font-extrabold tracking-[-0.025em] sm:text-[34px]"
          >
            {heading}
          </h2>
        </div>

        <button
          type="button"
          aria-expanded={formOpen}
          onClick={() => {
            setFormOpen((prev) => !prev);
            setSubmitState(null);
          }}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-ink bg-ink px-5 text-sm font-bold text-white transition hover:bg-purple"
        >
          {formOpen ? "Close review form" : "Write a review"}
        </button>
      </div>

      {/* Overview summary + distribution bars */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
        <div className="rounded-[22px] border-2 border-ink bg-cream p-5">
          {summary.reviewCount > 0 ? (
            <>
              <div className="flex items-baseline gap-2.5">
                <span className="text-[42px] leading-none font-extrabold tracking-[-0.03em]">
                  {summary.averageRating.toFixed(1)}
                </span>
                <span className="text-sm font-bold text-ink/70">out of 5</span>
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <StarRating rating={summary.averageRating} size="md" />
              </div>
              <p className="mt-2 text-sm font-semibold text-ink/75">
                Based on {summary.reviewCount} approved{" "}
                {summary.reviewCount === 1 ? "review" : "reviews"}
              </p>

              <div className="mt-4 space-y-1.5">
                {STARS_DESC.map((star) => {
                  const count = summary.distribution[star] ?? 0;
                  const pct =
                    summary.reviewCount > 0
                      ? Math.round((count / summary.reviewCount) * 100)
                      : 0;
                  const active = selectedStar === star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setSelectedStar((prev) => (prev === star ? null : star));
                        setPage(1);
                      }}
                      aria-pressed={active}
                      className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-1.5 py-1 text-left text-xs font-bold transition ${
                        active
                          ? "bg-lime text-ink"
                          : "hover:bg-sand/80 text-ink/85"
                      }`}
                    >
                      <span className="w-8 shrink-0">{star}★</span>
                      <span className="h-2.5 flex-1 overflow-hidden rounded-full border border-ink bg-white">
                        <span
                          className="block h-full bg-orange"
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                      <span className="w-7 shrink-0 text-right tabular-nums">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
              {selectedStar !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStar(null);
                    setPage(1);
                  }}
                  className="mt-3 cursor-pointer text-xs font-bold underline underline-offset-4"
                >
                  Show all ratings
                </button>
              )}
            </>
          ) : (
            <div>
              <StarRating rating={0} size="md" />
              <p className="mt-3 text-base font-extrabold">No reviews yet</p>
              <p className="mt-1 text-sm leading-6 text-ink/75">
                Be the first UK customer to share flavour, potency, or delivery
                feedback.
              </p>
              {!formOpen && (
                <button
                  type="button"
                  onClick={() => setFormOpen(true)}
                  className="mt-4 inline-flex h-10 cursor-pointer items-center rounded-full border-2 border-ink bg-lime px-4 text-xs font-extrabold text-ink"
                >
                  Write the first review
                </button>
              )}
            </div>
          )}
        </div>

        <div className="space-y-6">
          {formOpen && (
            <form
              onSubmit={(e) => void handleSubmit(e)}
              className="rounded-[22px] border-2 border-ink bg-sand p-5 sm:p-6"
            >
              <h3 className="text-lg font-extrabold tracking-[-0.01em]">
                Share your review
              </h3>
              <p className="mt-1 text-xs font-medium text-ink/75">
                Reviews are published after quick moderation. Matching your
                order email marks your review as a Verified Buyer.
              </p>

              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                aria-hidden="true"
                className="hidden"
              />

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {!isSingleProduct && reviewableProducts.length > 0 && (
                  <label className="block sm:col-span-2">
                    <span className="text-xs font-extrabold tracking-[0.06em] uppercase">
                      Product *
                    </span>
                    <select
                      required
                      value={targetProductId}
                      onChange={(e) => setTargetProductId(e.target.value)}
                      className={fieldCls}
                    >
                      {reviewableProducts.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <div className="sm:col-span-2">
                  <span className="block text-xs font-extrabold tracking-[0.06em] uppercase">
                    Your rating *
                  </span>
                  <div className="mt-1.5 flex items-center gap-3">
                    <StarRatingInput value={rating} onChange={setRating} />
                    <span className="text-sm font-bold text-ink/80">
                      {rating} / 5
                    </span>
                  </div>
                </div>

                <label className="block">
                  <span className="text-xs font-extrabold tracking-[0.06em] uppercase">
                    Your name *
                  </span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Callum T."
                    className={fieldCls}
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-extrabold tracking-[0.06em] uppercase">
                    Order email (optional)
                  </span>
                  <input
                    type="email"
                    maxLength={160}
                    value={authorEmail}
                    onChange={(e) => setAuthorEmail(e.target.value)}
                    placeholder="Never shown publicly"
                    className={fieldCls}
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="text-xs font-extrabold tracking-[0.06em] uppercase">
                    Headline (optional)
                  </span>
                  <input
                    type="text"
                    maxLength={120}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Sum up flavour, smoothness, or potency"
                    className={fieldCls}
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="text-xs font-extrabold tracking-[0.06em] uppercase">
                    Review *
                  </span>
                  <textarea
                    required
                    minLength={10}
                    maxLength={1500}
                    rows={4}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="What did you think of the flavour, strength, and UK delivery?"
                    className={fieldCls}
                  />
                </label>
              </div>

              {submitState && (
                <p
                  role={submitState.kind === "error" ? "alert" : "status"}
                  className={`mt-4 rounded-xl border-2 px-4 py-2.5 text-sm font-bold ${
                    submitState.kind === "error"
                      ? "border-[#c8102e] bg-[#fff5f6] text-[#c8102e]"
                      : "border-ink bg-lime text-ink"
                  }`}
                >
                  {submitState.text}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-11 cursor-pointer items-center rounded-full border-2 border-ink bg-pink px-6 text-sm font-extrabold text-ink transition hover:bg-lime disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting…" : "Submit review"}
                </button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="inline-flex h-11 cursor-pointer items-center rounded-full border-2 border-ink bg-white px-5 text-sm font-bold text-ink"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {visibleReviews.length === 0 ? (
            <div className="rounded-[22px] border-2 border-dashed border-ink/25 bg-cream/60 px-6 py-10 text-center">
              <p className="text-sm font-bold text-ink/75">
                {selectedStar !== null
                  ? `No approved ${selectedStar}-star reviews match this filter yet.`
                  : "Approved customer reviews will appear here once published."}
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {visibleReviews.map((review) => (
                <li
                  key={review.id}
                  className="rounded-[22px] border-2 border-ink/15 bg-cream/55 p-5"
                >
                  <article>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <StarRating rating={review.rating} size="sm" />
                          <span className="text-sm font-extrabold">
                            {review.authorName}
                          </span>
                          {review.verifiedPurchase && (
                            <span className="inline-flex h-5 items-center rounded-full border border-ink bg-teal px-2 text-[10px] font-extrabold tracking-[0.06em] text-ink uppercase">
                              Verified buyer
                            </span>
                          )}
                        </div>
                        {review.title && (
                          <h3 className="mt-2 text-base font-extrabold leading-snug">
                            {review.title}
                          </h3>
                        )}
                      </div>

                      <time
                        dateTime={review.createdAt}
                        className="text-xs font-semibold text-ink/65"
                      >
                        {formatReviewDate(review.createdAt)}
                      </time>
                    </div>

                    {!isSingleProduct && review.productId && (
                      <Link
                        href={`/products/${review.productId}`}
                        className="mt-3 inline-flex items-center gap-2.5 rounded-xl border border-ink/20 bg-white px-2.5 py-1.5 text-xs font-bold hover:bg-lime"
                      >
                        {review.productImage && (
                          <span className="relative size-6 shrink-0 overflow-hidden rounded-md border border-ink bg-cream">
                            <Image
                              src={review.productImage}
                              alt={review.productName}
                              fill
                              sizes="24px"
                              unoptimized={!isOptimizableImage(review.productImage)}
                              className="object-cover"
                            />
                          </span>
                        )}
                        <span className="underline underline-offset-2">
                          {review.productName}
                        </span>
                      </Link>
                    )}

                    <p className="mt-3 text-[15px] leading-6 text-ink/90">
                      {review.body}
                    </p>

                    {review.adminReply && (
                      <div className="mt-4 rounded-2xl border-l-4 border-purple bg-white px-4 py-3 text-sm">
                        <p className="text-[11px] font-extrabold tracking-[0.08em] text-purple uppercase">
                          Momo Eliquid team reply
                        </p>
                        <p className="mt-1 leading-6 text-ink/85">
                          {review.adminReply}
                        </p>
                      </div>
                    )}
                  </article>
                </li>
              ))}
            </ul>
          )}

          {filteredReviews.length > REVIEWS_PER_PAGE && (
            <div className="pt-2">
              <Pagination
                page={safePage}
                pageSize={REVIEWS_PER_PAGE}
                totalItems={filteredReviews.length}
                itemLabel="reviews"
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
