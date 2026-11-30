export const REVIEW_STATUS_OPTIONS = [
  { id: "pending" as const, label: "Pending" },
  { id: "approved" as const, label: "Approved" },
  { id: "rejected" as const, label: "Rejected" },
] as const;

export type ReviewStatus = (typeof REVIEW_STATUS_OPTIONS)[number]["id"];

export type RatingStar = 1 | 2 | 3 | 4 | 5;

export type RatingDistribution = Record<RatingStar, number>;

export type ReviewSummary = {
  averageRating: number;
  reviewCount: number;
  distribution: RatingDistribution;
};

export type PublicReview = {
  id: number;
  productId: string;
  productName: string;
  productImage: string;
  authorName: string;
  rating: RatingStar;
  title: string;
  body: string;
  verifiedPurchase: boolean;
  adminReply: string;
  adminRepliedAt: string | null;
  createdAt: string;
};

export type AdminReviewRecord = PublicReview & {
  authorEmail: string;
  status: ReviewStatus;
  categorySlug: string;
  updatedAt: string;
};

export type AdminReviewStats = {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  averageRating: number;
};

export function emptyReviewSummary(): ReviewSummary {
  return {
    averageRating: 0,
    reviewCount: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  };
}

/** Formats an ISO timestamp as a concise UK calendar date (e.g. "28 Nov 2026"). */
export function formatReviewDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/London",
  }).format(date);
}
