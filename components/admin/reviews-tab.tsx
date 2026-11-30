"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useMemo, useState } from "react";
import Pagination, { paginateItems } from "@/components/pagination";
import { StarRating, StarRatingInput } from "@/components/star-rating";
import type { Product } from "@/lib/catalog";
import { isOptimizableImage } from "@/lib/media";
import {
  type AdminReviewRecord,
  type AdminReviewStats,
  REVIEW_STATUS_OPTIONS,
  type RatingStar,
  type ReviewStatus,
  formatReviewDate,
} from "@/lib/reviews";

const REVIEWS_PER_PAGE = 8;

const STATUS_STYLE: Record<ReviewStatus, { label: string; cls: string }> = {
  pending: { label: "Pending", cls: "bg-lime text-ink" },
  approved: { label: "Approved", cls: "bg-teal text-ink" },
  rejected: { label: "Rejected", cls: "bg-pink text-ink" },
};

const fieldCls =
  "mt-1.5 block w-full rounded-xl border-2 border-ink bg-white px-3.5 py-2 text-sm font-medium placeholder:text-ink/45 focus-visible:outline-2 focus-visible:outline-ink";

function ReviewDetailPanel({
  review,
  canWrite,
  busyId,
  onPatchReview,
  onDeleteReview,
}: {
  review: AdminReviewRecord;
  canWrite: boolean;
  busyId: number | null;
  onPatchReview: (
    reviewId: number,
    payload: Record<string, unknown>,
    successMsg: string,
  ) => Promise<void>;
  onDeleteReview: (reviewId: number) => Promise<void>;
}) {
  const [replyDraft, setReplyDraft] = useState(review.adminReply);
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [editRating, setEditRating] = useState<RatingStar>(review.rating);
  const [editAuthorName, setEditAuthorName] = useState(review.authorName);
  const [editAuthorEmail, setEditAuthorEmail] = useState(review.authorEmail);
  const [editTitle, setEditTitle] = useState(review.title);
  const [editBody, setEditBody] = useState(review.body);

  const busy = busyId === review.id;

  async function handleSaveReply(e: FormEvent) {
    e.preventDefault();
    await onPatchReview(
      review.id,
      { adminReply: replyDraft },
      replyDraft.trim() ? "Official store reply saved." : "Store reply cleared.",
    );
  }

  async function handleSaveEdit(e: FormEvent) {
    e.preventDefault();
    await onPatchReview(
      review.id,
      {
        rating: editRating,
        authorName: editAuthorName,
        authorEmail: editAuthorEmail,
        title: editTitle,
        body: editBody,
      },
      "Review updated.",
    );
    setEditing(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/15 pb-4">
        <div className="flex min-w-0 items-center gap-3">
          {review.productImage && (
            <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border-2 border-ink bg-cream">
              <Image
                src={review.productImage}
                alt={review.productName}
                fill
                sizes="48px"
                unoptimized={!isOptimizableImage(review.productImage)}
                className="object-cover"
              />
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold tracking-[0.08em] uppercase text-ink/60">
              Review #{review.id} · {formatReviewDate(review.createdAt)}
            </p>
            <h3 className="truncate text-lg font-extrabold">
              {review.productName}
            </h3>
            <p className="truncate text-xs text-ink/70">
              By <span className="font-bold text-ink">{review.authorName}</span>
              {review.authorEmail ? ` (${review.authorEmail})` : ""}
            </p>
          </div>
        </div>

        <Link
          href={`/products/${review.productId}#reviews`}
          target="_blank"
          className="inline-flex h-9 shrink-0 items-center rounded-full border-2 border-ink bg-sand px-3.5 text-xs font-extrabold hover:bg-lime"
        >
          View product ↗
        </Link>
      </div>

      {/* Status controls */}
      <div>
        <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-ink/60">
          Moderation status
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {REVIEW_STATUS_OPTIONS.map((opt) => {
            const active = review.status === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={!canWrite || active || busy}
                onClick={() =>
                  void onPatchReview(
                    review.id,
                    { status: opt.id },
                    `Review #${review.id} marked ${opt.label.toLowerCase()}.`,
                  )
                }
                className={`h-9 cursor-pointer rounded-xl border-2 border-ink px-2.5 text-xs font-extrabold transition disabled:cursor-default ${
                  active
                    ? "bg-ink text-cream"
                    : "bg-cream hover:bg-lime disabled:opacity-50"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Verified badge toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/20 bg-cream px-4 py-3">
        <div>
          <p className="text-xs font-extrabold">Verified buyer badge</p>
          <p className="text-[11px] text-ink/70">
            Displays a green Verified buyer pill next to the reviewer&apos;s name.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={review.verifiedPurchase}
          disabled={!canWrite || busy}
          onClick={() =>
            void onPatchReview(
              review.id,
              { verifiedPurchase: !review.verifiedPurchase },
              review.verifiedPurchase
                ? "Verified buyer badge removed."
                : "Verified buyer badge enabled.",
            )
          }
          className={`inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border-2 border-ink px-3.5 text-xs font-extrabold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            review.verifiedPurchase ? "bg-teal text-ink" : "bg-white text-ink/75"
          }`}
        >
          <span>{review.verifiedPurchase ? "Verified" : "Unverified"}</span>
        </button>
      </div>

      {/* Review content + optional edit mode */}
      <div className="rounded-2xl border-2 border-ink/15 bg-cream/60 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <StarRating rating={review.rating} size="md" />
            <span className="text-xs font-extrabold">{review.rating}/5</span>
          </div>
          {canWrite && (
            <button
              type="button"
              onClick={() => setEditing((prev) => !prev)}
              className="cursor-pointer text-xs font-extrabold underline underline-offset-4"
            >
              {editing ? "Cancel edit" : "Edit content"}
            </button>
          )}
        </div>

        {editing ? (
          <form onSubmit={(e) => void handleSaveEdit(e)} className="mt-3 space-y-3">
            <div>
              <span className="block text-[11px] font-extrabold uppercase text-ink/70">
                Rating
              </span>
              <div className="mt-1">
                <StarRatingInput
                  value={editRating}
                  onChange={setEditRating}
                  size="md"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-[11px] font-extrabold uppercase text-ink/70">
                  Author name
                </span>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={editAuthorName}
                  onChange={(e) => setEditAuthorName(e.target.value)}
                  className={fieldCls}
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-extrabold uppercase text-ink/70">
                  Author email
                </span>
                <input
                  type="email"
                  maxLength={160}
                  value={editAuthorEmail}
                  onChange={(e) => setEditAuthorEmail(e.target.value)}
                  className={fieldCls}
                />
              </label>
            </div>

            <label className="block">
              <span className="text-[11px] font-extrabold uppercase text-ink/70">
                Headline
              </span>
              <input
                type="text"
                maxLength={120}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className={fieldCls}
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-extrabold uppercase text-ink/70">
                Review text
              </span>
              <textarea
                required
                minLength={10}
                maxLength={1500}
                rows={4}
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
                className={fieldCls}
              />
            </label>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-9 cursor-pointer items-center rounded-full border-2 border-ink bg-lime px-4 text-xs font-extrabold text-ink disabled:opacity-50"
            >
              {busy ? "Saving…" : "Save changes"}
            </button>
          </form>
        ) : (
          <div className="mt-3">
            {review.title && (
              <p className="text-base font-extrabold">{review.title}</p>
            )}
            <p className="mt-1.5 text-sm leading-6 text-ink/85">
              {review.body}
            </p>
          </div>
        )}
      </div>

      {/* Store reply editor */}
      <form
        onSubmit={(e) => void handleSaveReply(e)}
        className="rounded-2xl border-2 border-ink/15 bg-white p-4"
      >
        <label className="block">
          <span className="text-xs font-extrabold tracking-[0.08em] uppercase text-ink/70">
            Official Momo Eliquid reply
          </span>
          <textarea
            rows={3}
            maxLength={1000}
            disabled={!canWrite}
            value={replyDraft}
            onChange={(e) => setReplyDraft(e.target.value)}
            placeholder="Write a public response to appear below this review…"
            className={fieldCls}
          />
        </label>
        {canWrite && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-9 cursor-pointer items-center rounded-full border-2 border-ink bg-ink px-4 text-xs font-extrabold text-white hover:bg-purple disabled:opacity-50"
            >
              {busy ? "Saving…" : "Save reply"}
            </button>
            {review.adminReply && (
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setReplyDraft("");
                  void onPatchReview(
                    review.id,
                    { adminReply: "" },
                    "Store reply cleared.",
                  );
                }}
                className="inline-flex h-9 cursor-pointer items-center rounded-full border-2 border-ink bg-white px-3.5 text-xs font-bold hover:bg-sand disabled:opacity-50"
              >
                Clear reply
              </button>
            )}
          </div>
        )}
      </form>

      {/* Delete review */}
      {canWrite && (
        <div className="border-t border-ink/15 pt-4">
          {confirmDelete ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#c8102e] bg-[#fff5f6] px-4 py-3">
              <span className="text-xs font-extrabold text-[#c8102e]">
                Permanently delete review #{review.id}?
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void onDeleteReview(review.id)}
                  className="inline-flex h-8 cursor-pointer items-center rounded-full border-2 border-[#c8102e] bg-[#c8102e] px-3.5 text-xs font-extrabold text-white disabled:opacity-50"
                >
                  {busy ? "Deleting…" : "Confirm delete"}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setConfirmDelete(false)}
                  className="inline-flex h-8 cursor-pointer items-center rounded-full border-2 border-ink bg-white px-3.5 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex h-9 cursor-pointer items-center rounded-full border-2 border-[#c8102e] bg-white px-4 text-xs font-extrabold text-[#c8102e] hover:bg-[#fff5f6]"
            >
              Delete review
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ReviewsTab({
  reviews,
  stats,
  products,
  canWrite,
  onMutated,
  onFlash,
}: {
  reviews: AdminReviewRecord[];
  stats: AdminReviewStats | null;
  products: Product[];
  canWrite: boolean;
  onMutated: () => Promise<void>;
  onFlash: (kind: "success" | "error", text: string) => void;
}) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [ratingFilter, setRatingFilter] = useState<string>("all");
  const [productFilter, setProductFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);

  const productOptions = useMemo(() => {
    if (products.length > 0) {
      return products.map((p) => ({ id: p.id, name: p.name }));
    }
    const map = new Map<string, string>();
    for (const r of reviews) {
      if (!map.has(r.productId)) map.set(r.productId, r.productName);
    }
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [products, reviews]);

  const [newProductId, setNewProductId] = useState(
    () => productOptions[0]?.id ?? "",
  );
  const [newRating, setNewRating] = useState<RatingStar>(5);
  const [newAuthorName, setNewAuthorName] = useState("");
  const [newAuthorEmail, setNewAuthorEmail] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newStatus, setNewStatus] = useState<ReviewStatus>("approved");
  const [newVerified, setNewVerified] = useState(true);
  const [newReply, setNewReply] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reviews.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (ratingFilter !== "all" && String(r.rating) !== ratingFilter) {
        return false;
      }
      if (productFilter !== "all" && r.productId !== productFilter) return false;
      if (!q) return true;
      const haystack =
        `${r.authorName} ${r.authorEmail} ${r.title} ${r.body} ${r.productName} ${r.productId}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [reviews, statusFilter, ratingFilter, productFilter, search]);

  const { items: pageReviews, safePage } = paginateItems(
    filtered,
    page,
    REVIEWS_PER_PAGE,
  );

  const selectedReview = useMemo(() => {
    if (selectedId !== null) {
      const found = filtered.find((r) => r.id === selectedId);
      if (found) return found;
    }
    return pageReviews[0] ?? filtered[0] ?? null;
  }, [filtered, pageReviews, selectedId]);

  async function handlePatchReview(
    reviewId: number,
    payload: Record<string, unknown>,
    successMsg: string,
  ) {
    setBusyId(reviewId);
    try {
      const res = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        onFlash("error", json.error ?? "Unable to update review.");
        return;
      }
      await onMutated();
      onFlash("success", successMsg);
    } catch {
      onFlash("error", "Network error updating review.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteReview(reviewId: number) {
    setBusyId(reviewId);
    try {
      const res = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        onFlash("error", json.error ?? "Unable to delete review.");
        return;
      }
      if (selectedId === reviewId) setSelectedId(null);
      await onMutated();
      onFlash("success", `Review #${reviewId} deleted.`);
    } catch {
      onFlash("error", "Network error deleting review.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleCreateReview(e: FormEvent) {
    e.preventDefault();
    const chosenProductId = newProductId || productOptions[0]?.id || "";
    if (!chosenProductId) {
      onFlash("error", "Please select a product.");
      return;
    }

    setCreating(true);
    try {
      const res = await fetch("/api/admin/reviews", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: chosenProductId,
          rating: newRating,
          authorName: newAuthorName,
          authorEmail: newAuthorEmail,
          title: newTitle,
          body: newBody,
          status: newStatus,
          verifiedPurchase: newVerified,
          adminReply: newReply,
        }),
      });
      const json = (await res.json()) as {
        review?: AdminReviewRecord;
        error?: string;
      };
      if (!res.ok) {
        onFlash("error", json.error ?? "Unable to create review.");
        return;
      }

      setNewAuthorName("");
      setNewAuthorEmail("");
      setNewTitle("");
      setNewBody("");
      setNewReply("");
      setNewRating(5);
      setCreateOpen(false);
      if (json.review) setSelectedId(json.review.id);
      await onMutated();
      onFlash("success", "Product review added.");
    } catch {
      onFlash("error", "Network error creating review.");
    } finally {
      setCreating(false);
    }
  }

  const totalCount = stats?.total ?? reviews.length;
  const pendingCount =
    stats?.pending ?? reviews.filter((r) => r.status === "pending").length;
  const approvedCount =
    stats?.approved ?? reviews.filter((r) => r.status === "approved").length;
  const avgRating = stats?.averageRating ?? 0;

  return (
    <div className="space-y-6">
      {/* KPI strip */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-3xl border-2 border-ink bg-white p-5 shadow-[4px_4px_0_var(--color-ink)]">
          <p className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-ink/60">
            Total Reviews
          </p>
          <p className="mt-2 text-3xl font-extrabold tabular-nums">
            {totalCount}
          </p>
        </div>

        <div
          className={`rounded-3xl border-2 border-ink p-5 shadow-[4px_4px_0_var(--color-ink)] ${
            pendingCount > 0 ? "bg-lime" : "bg-white"
          }`}
        >
          <p className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-ink/70">
            Pending Moderation
          </p>
          <p className="mt-2 text-3xl font-extrabold tabular-nums">
            {pendingCount}
          </p>
        </div>

        <div className="rounded-3xl border-2 border-ink bg-teal p-5 shadow-[4px_4px_0_var(--color-ink)]">
          <p className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-ink/75">
            Approved Live
          </p>
          <p className="mt-2 text-3xl font-extrabold tabular-nums">
            {approvedCount}
          </p>
        </div>

        <div className="rounded-3xl border-2 border-ink bg-white p-5 shadow-[4px_4px_0_var(--color-ink)]">
          <p className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-ink/60">
            Approved Average
          </p>
          <p className="mt-2 text-3xl font-extrabold tabular-nums">
            ★ {avgRating > 0 ? avgRating.toFixed(1) : "—"}
          </p>
        </div>
      </div>

      {/* Filters & create CTA */}
      <div className="rounded-3xl border-2 border-ink bg-white p-5 shadow-[4px_4px_0_var(--color-ink)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["all", "pending", "approved", "rejected"] as const).map(
              (status) => {
                const active = statusFilter === status;
                const label =
                  status === "all"
                    ? "All"
                    : REVIEW_STATUS_OPTIONS.find((o) => o.id === status)?.label ??
                      status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => {
                      setStatusFilter(status);
                      setPage(1);
                    }}
                    className={`inline-flex h-9 cursor-pointer items-center rounded-full border-2 border-ink px-4 text-xs font-extrabold transition ${
                      active ? "bg-ink text-cream" : "bg-cream hover:bg-lime"
                    }`}
                  >
                    {label}
                  </button>
                );
              },
            )}
          </div>

          {canWrite && (
            <button
              type="button"
              onClick={() => setCreateOpen((prev) => !prev)}
              className="inline-flex h-10 cursor-pointer items-center rounded-full border-2 border-ink bg-lime px-5 text-xs font-extrabold text-ink transition hover:bg-pink"
            >
              {createOpen ? "Close form" : "+ Add review"}
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <input
            type="search"
            aria-label="Search reviews"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search author, email, headline, product…"
            className={fieldCls.replace("mt-1.5 ", "")}
          />
          <select
            aria-label="Filter by product"
            value={productFilter}
            onChange={(e) => {
              setProductFilter(e.target.value);
              setPage(1);
            }}
            className={fieldCls.replace("mt-1.5 ", "")}
          >
            <option value="all">All products</option>
            {productOptions.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by rating"
            value={ratingFilter}
            onChange={(e) => {
              setRatingFilter(e.target.value);
              setPage(1);
            }}
            className={fieldCls.replace("mt-1.5 ", "")}
          >
            <option value="all">All star ratings</option>
            <option value="5">5 stars</option>
            <option value="4">4 stars</option>
            <option value="3">3 stars</option>
            <option value="2">2 stars</option>
            <option value="1">1 star</option>
          </select>
        </div>

        {createOpen && canWrite && (
          <form
            onSubmit={(e) => void handleCreateReview(e)}
            className="mt-5 rounded-2xl border-2 border-ink bg-sand p-5"
          >
            <h3 className="text-base font-extrabold">Add product review</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <label className="block sm:col-span-2 lg:col-span-2">
                <span className="text-xs font-extrabold uppercase">Product *</span>
                <select
                  required
                  value={newProductId || productOptions[0]?.id || ""}
                  onChange={(e) => setNewProductId(e.target.value)}
                  className={fieldCls}
                >
                  {productOptions.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>

              <div>
                <span className="block text-xs font-extrabold uppercase">
                  Rating *
                </span>
                <div className="mt-2">
                  <StarRatingInput
                    value={newRating}
                    onChange={setNewRating}
                    size="md"
                  />
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-extrabold uppercase">
                  Author name *
                </span>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={newAuthorName}
                  onChange={(e) => setNewAuthorName(e.target.value)}
                  placeholder="Customer name"
                  className={fieldCls}
                />
              </label>

              <label className="block">
                <span className="text-xs font-extrabold uppercase">
                  Author email
                </span>
                <input
                  type="email"
                  maxLength={160}
                  value={newAuthorEmail}
                  onChange={(e) => setNewAuthorEmail(e.target.value)}
                  placeholder="Optional"
                  className={fieldCls}
                />
              </label>

              <label className="block">
                <span className="text-xs font-extrabold uppercase">Status</span>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as ReviewStatus)}
                  className={fieldCls}
                >
                  {REVIEW_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block sm:col-span-2">
                <span className="text-xs font-extrabold uppercase">
                  Headline
                </span>
                <input
                  type="text"
                  maxLength={120}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Optional review title"
                  className={fieldCls}
                />
              </label>

              <label className="flex items-center gap-2.5 pt-6 text-xs font-extrabold uppercase">
                <input
                  type="checkbox"
                  checked={newVerified}
                  onChange={(e) => setNewVerified(e.target.checked)}
                  className="size-4 accent-ink"
                />
                Verified buyer badge
              </label>

              <label className="block sm:col-span-2 lg:col-span-3">
                <span className="text-xs font-extrabold uppercase">
                  Review body *
                </span>
                <textarea
                  required
                  minLength={10}
                  maxLength={1500}
                  rows={3}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Customer review content…"
                  className={fieldCls}
                />
              </label>

              <label className="block sm:col-span-2 lg:col-span-3">
                <span className="text-xs font-extrabold uppercase">
                  Initial store reply (optional)
                </span>
                <input
                  type="text"
                  maxLength={1000}
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  placeholder="Optional Momo Eliquid response"
                  className={fieldCls}
                />
              </label>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="submit"
                disabled={creating}
                className="inline-flex h-10 cursor-pointer items-center rounded-full border-2 border-ink bg-ink px-5 text-xs font-extrabold text-white hover:bg-purple disabled:opacity-50"
              >
                {creating ? "Saving…" : "Create review"}
              </button>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="inline-flex h-10 cursor-pointer items-center rounded-full border-2 border-ink bg-white px-4 text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Master-detail moderation workspace */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-ink bg-white px-6 py-12 text-center shadow-[4px_4px_0_var(--color-ink)]">
          <p className="text-base font-extrabold">No reviews match your filters</p>
          <p className="mt-1 text-sm text-ink/70">
            Adjust status, product, rating, or search criteria above.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start">
          {/* Review list */}
          <div className="space-y-3">
            {pageReviews.map((item) => {
              const isSelected = selectedReview?.id === item.id;
              const badge = STATUS_STYLE[item.status];
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`cursor-pointer rounded-3xl border-2 border-ink p-4 transition ${
                    isSelected
                      ? "bg-sand shadow-[5px_5px_0_var(--color-ink)]"
                      : "bg-white hover:bg-cream"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {item.productImage && (
                        <div className="relative size-11 shrink-0 overflow-hidden rounded-xl border border-ink bg-cream">
                          <Image
                            src={item.productImage}
                            alt={item.productName}
                            fill
                            sizes="44px"
                            unoptimized={!isOptimizableImage(item.productImage)}
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold">
                          {item.productName}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                          <StarRating rating={item.rating} size="sm" />
                          <span className="text-xs font-bold text-ink/75">
                            {item.authorName}
                          </span>
                          {item.verifiedPurchase && (
                            <span className="rounded-full border border-ink bg-teal px-2 py-0.5 text-[10px] font-extrabold uppercase">
                              Verified
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={`rounded-full border border-ink px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-[11px] font-semibold text-ink/60">
                        {formatReviewDate(item.createdAt)}
                      </span>
                    </div>
                  </div>

                  {item.title && (
                    <p className="mt-2.5 truncate text-sm font-bold">
                      {item.title}
                    </p>
                  )}
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-ink/75">
                    {item.body}
                  </p>

                  {canWrite && (
                    <div
                      className="mt-3 flex flex-wrap gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.status !== "approved" && (
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() =>
                            void handlePatchReview(
                              item.id,
                              { status: "approved" },
                              `Review #${item.id} approved and published.`,
                            )
                          }
                          className="inline-flex h-7 cursor-pointer items-center rounded-full border border-ink bg-teal px-3 text-[11px] font-extrabold text-ink disabled:opacity-50"
                        >
                          Approve
                        </button>
                      )}
                      {item.status !== "rejected" && (
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() =>
                            void handlePatchReview(
                              item.id,
                              { status: "rejected" },
                              `Review #${item.id} hidden from storefront.`,
                            )
                          }
                          className="inline-flex h-7 cursor-pointer items-center rounded-full border border-ink bg-white px-3 text-[11px] font-extrabold text-ink hover:bg-pink disabled:opacity-50"
                        >
                          Reject
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })}

            {filtered.length > REVIEWS_PER_PAGE && (
              <div className="pt-2">
                <Pagination
                  variant="admin"
                  page={safePage}
                  pageSize={REVIEWS_PER_PAGE}
                  totalItems={filtered.length}
                  itemLabel="reviews"
                  onPageChange={setPage}
                />
              </div>
            )}
          </div>

          {/* Sticky detail moderator pane */}
          <div className="rounded-3xl border-2 border-ink bg-white p-5 shadow-[5px_5px_0_var(--color-ink)] lg:sticky lg:top-24">
            {selectedReview ? (
              <ReviewDetailPanel
                key={selectedReview.id}
                review={selectedReview}
                canWrite={canWrite}
                busyId={busyId}
                onPatchReview={handlePatchReview}
                onDeleteReview={handleDeleteReview}
              />
            ) : (
              <p className="py-12 text-center text-sm text-ink/65">
                Select a review to moderate or reply.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
