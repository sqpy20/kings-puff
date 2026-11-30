import { cacheLife, cacheTag, revalidatePath, revalidateTag } from "next/cache";
import "server-only";
import { getPool } from "./db";
import {
  type AdminReviewRecord,
  type AdminReviewStats,
  type PublicReview,
  REVIEW_STATUS_OPTIONS,
  type RatingDistribution,
  type RatingStar,
  type ReviewStatus,
  type ReviewSummary,
  emptyReviewSummary,
} from "./reviews";

type ReviewRow = {
  id: number | string;
  product_id: string;
  product_name: string | null;
  product_image: string | null;
  category_slug: string | null;
  author_name: string;
  author_email: string;
  rating: number | string;
  title: string;
  body: string;
  status: string;
  verified_purchase: boolean;
  admin_reply: string;
  admin_replied_at: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
};

export class ReviewDataError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const VALID_STATUSES = new Set<string>(REVIEW_STATUS_OPTIONS.map((o) => o.id));
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toIso(value: Date | string | null | undefined): string {
  if (!value) return "";
  return value instanceof Date ? value.toISOString() : String(value);
}

function toStar(value: number | string): RatingStar {
  const num = Math.trunc(Number(value));
  if (num <= 1) return 1;
  if (num >= 5) return 5;
  return num as RatingStar;
}

function toStatus(value: string): ReviewStatus {
  return VALID_STATUSES.has(value) ? (value as ReviewStatus) : "pending";
}

function mapPublicReview(row: ReviewRow): PublicReview {
  const repliedAt = toIso(row.admin_replied_at);
  return {
    id: Number(row.id),
    productId: row.product_id,
    productName: row.product_name ?? row.product_id,
    productImage: row.product_image ?? "",
    authorName: row.author_name,
    rating: toStar(row.rating),
    title: row.title,
    body: row.body,
    verifiedPurchase: Boolean(row.verified_purchase),
    adminReply: row.admin_reply,
    adminRepliedAt: repliedAt || null,
    createdAt: toIso(row.created_at),
  };
}

function mapAdminReview(row: ReviewRow): AdminReviewRecord {
  return {
    ...mapPublicReview(row),
    authorEmail: row.author_email,
    status: toStatus(row.status),
    categorySlug: row.category_slug ?? "",
    updatedAt: toIso(row.updated_at),
  };
}

function buildSummary(reviews: readonly PublicReview[]): ReviewSummary {
  if (reviews.length === 0) return emptyReviewSummary();
  const distribution: RatingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  for (const r of reviews) {
    distribution[r.rating] += 1;
    sum += r.rating;
  }
  return {
    averageRating: Number((sum / reviews.length).toFixed(1)),
    reviewCount: reviews.length,
    distribution,
  };
}

const REVIEW_SELECT = `
  SELECT
    r.id,
    r.product_id,
    p.name AS product_name,
    p.image AS product_image,
    p.category_slug,
    r.author_name,
    r.author_email,
    r.rating,
    r.title,
    r.body,
    r.status,
    r.verified_purchase,
    r.admin_reply,
    r.admin_replied_at,
    r.created_at,
    r.updated_at
  FROM public.product_reviews r
  INNER JOIN public.products p ON p.id = r.product_id
`;

/** Invalidates review and product storefront caches after moderation or submission updates. */
export function revalidateReviewCache(productId?: string) {
  revalidateTag("reviews", { expire: 0 });
  revalidateTag("products", { expire: 0 });
  if (productId) {
    revalidateTag(`product:${productId}`, { expire: 0 });
    revalidateTag(`reviews:${productId}`, { expire: 0 });
    revalidatePath(`/products/${productId}`);
  }
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/shop/[category]", "page");
}

/** Cached read of all approved public reviews and summary stats for a single product. */
export async function getApprovedReviewsByProduct(
  productId: string,
): Promise<{ reviews: PublicReview[]; summary: ReviewSummary }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("reviews", `reviews:${productId}`);

  const db = getPool();
  const res = await db.query<ReviewRow>(
    `${REVIEW_SELECT}
     WHERE r.product_id = $1 AND r.status = 'approved' AND p.active = true
     ORDER BY r.verified_purchase DESC, r.created_at DESC`,
    [productId],
  );
  const reviews = res.rows.map(mapPublicReview);
  return { reviews, summary: buildSummary(reviews) };
}

/** Cached read of top approved public reviews + aggregate summary for all products or one collection. */
export async function getApprovedReviewsForCollection(
  categorySlug?: string,
  limit = 12,
): Promise<{ reviews: PublicReview[]; summary: ReviewSummary }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("reviews", categorySlug ? `catalog:${categorySlug}` : "reviews:all");

  const safeLimit = Math.max(1, Math.min(100, Math.trunc(limit)));
  const db = getPool();

  const statsQuery = categorySlug
    ? db.query<{
        review_count: number;
        average_rating: number | string;
        r1: number;
        r2: number;
        r3: number;
        r4: number;
        r5: number;
      }>(
        `SELECT
           COUNT(*)::int AS review_count,
           COALESCE(ROUND(AVG(r.rating)::numeric, 1), 0)::float AS average_rating,
           COUNT(*) FILTER (WHERE r.rating = 1)::int AS r1,
           COUNT(*) FILTER (WHERE r.rating = 2)::int AS r2,
           COUNT(*) FILTER (WHERE r.rating = 3)::int AS r3,
           COUNT(*) FILTER (WHERE r.rating = 4)::int AS r4,
           COUNT(*) FILTER (WHERE r.rating = 5)::int AS r5
         FROM public.product_reviews r
         INNER JOIN public.products p ON p.id = r.product_id
         WHERE r.status = 'approved' AND p.active = true AND p.category_slug = $1`,
        [categorySlug],
      )
    : db.query<{
        review_count: number;
        average_rating: number | string;
        r1: number;
        r2: number;
        r3: number;
        r4: number;
        r5: number;
      }>(
        `SELECT
           COUNT(*)::int AS review_count,
           COALESCE(ROUND(AVG(r.rating)::numeric, 1), 0)::float AS average_rating,
           COUNT(*) FILTER (WHERE r.rating = 1)::int AS r1,
           COUNT(*) FILTER (WHERE r.rating = 2)::int AS r2,
           COUNT(*) FILTER (WHERE r.rating = 3)::int AS r3,
           COUNT(*) FILTER (WHERE r.rating = 4)::int AS r4,
           COUNT(*) FILTER (WHERE r.rating = 5)::int AS r5
         FROM public.product_reviews r
         INNER JOIN public.products p ON p.id = r.product_id
         WHERE r.status = 'approved' AND p.active = true`,
      );

  const listQuery = categorySlug
    ? db.query<ReviewRow>(
        `${REVIEW_SELECT}
         WHERE r.status = 'approved' AND p.active = true AND p.category_slug = $1
         ORDER BY r.verified_purchase DESC, r.created_at DESC
         LIMIT $2`,
        [categorySlug, safeLimit],
      )
    : db.query<ReviewRow>(
        `${REVIEW_SELECT}
         WHERE r.status = 'approved' AND p.active = true
         ORDER BY r.verified_purchase DESC, r.created_at DESC
         LIMIT $1`,
        [safeLimit],
      );

  const [statsRes, listRes] = await Promise.all([statsQuery, listQuery]);
  const stat = statsRes.rows[0];
  const reviewCount = Number(stat?.review_count ?? 0);

  return {
    reviews: listRes.rows.map(mapPublicReview),
    summary:
      reviewCount === 0
        ? emptyReviewSummary()
        : {
            averageRating: Number(stat?.average_rating ?? 0),
            reviewCount,
            distribution: {
              1: Number(stat?.r1 ?? 0),
              2: Number(stat?.r2 ?? 0),
              3: Number(stat?.r3 ?? 0),
              4: Number(stat?.r4 ?? 0),
              5: Number(stat?.r5 ?? 0),
            },
          },
  };
}

function validateProductId(raw: unknown): string {
  const id = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (!id || id.length > 80 || !SLUG_RE.test(id)) {
    throw new ReviewDataError(400, "Please choose a valid product.");
  }
  return id;
}

function validateAuthorName(raw: unknown): string {
  const value = typeof raw === "string" ? raw.replace(/\s+/g, " ").trim() : "";
  if (value.length < 2 || value.length > 80) {
    throw new ReviewDataError(
      400,
      "Your name must be between 2 and 80 characters.",
    );
  }
  return value;
}

function validateOptionalEmail(raw: unknown): string {
  const value = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (!value) return "";
  if (value.length > 160 || !EMAIL_RE.test(value)) {
    throw new ReviewDataError(400, "Please enter a valid email address.");
  }
  return value;
}

function validateRating(raw: unknown): RatingStar {
  const num = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isInteger(num) || num < 1 || num > 5) {
    throw new ReviewDataError(400, "Rating must be between 1 and 5 stars.");
  }
  return num as RatingStar;
}

function validateOptionalTitle(raw: unknown): string {
  const value = typeof raw === "string" ? raw.replace(/\s+/g, " ").trim() : "";
  if (value.length > 120) {
    throw new ReviewDataError(
      400,
      "Review headline must be at most 120 characters.",
    );
  }
  return value;
}

function validateBody(raw: unknown): string {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (value.length < 10 || value.length > 1500) {
    throw new ReviewDataError(
      400,
      "Review text must be between 10 and 1,500 characters.",
    );
  }
  return value;
}

function validateStatus(raw: unknown, fallback: ReviewStatus): ReviewStatus {
  if (raw === undefined || raw === null || raw === "") return fallback;
  const value = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (!VALID_STATUSES.has(value)) {
    throw new ReviewDataError(
      400,
      `Status must be one of: ${REVIEW_STATUS_OPTIONS.map((o) => o.id).join(", ")}.`,
    );
  }
  return value as ReviewStatus;
}

function validateAdminReply(raw: unknown): string {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (value.length > 1000) {
    throw new ReviewDataError(
      400,
      "Store reply must be at most 1,000 characters.",
    );
  }
  return value;
}

/** Validates and stores a customer-submitted product review in the pending moderation queue. */
export async function submitPublicReview(
  input: Record<string, unknown>,
): Promise<{ accepted: boolean; status: ReviewStatus }> {
  const honeypot =
    typeof input.website === "string" ? input.website.trim() : "";
  if (honeypot) {
    return { accepted: true, status: "pending" };
  }

  const productId = validateProductId(input.productId);
  const authorName = validateAuthorName(input.authorName);
  const authorEmail = validateOptionalEmail(input.authorEmail);
  const rating = validateRating(input.rating);
  const title = validateOptionalTitle(input.title);
  const body = validateBody(input.body);

  const db = getPool();
  const productCheck = await db.query<{ id: string }>(
    "SELECT id FROM public.products WHERE id = $1 AND active = true",
    [productId],
  );
  if (!productCheck.rows[0]) {
    throw new ReviewDataError(404, "Selected product was not found.");
  }

  let verifiedPurchase = false;
  if (authorEmail) {
    const orderCheck = await db.query<{ found: number }>(
      `SELECT 1 AS found
       FROM public.orders
       WHERE lower(email) = lower($1)
         AND status <> 'cancelled'
         AND items @> $2::jsonb
       LIMIT 1`,
      [authorEmail, JSON.stringify([{ productId }])],
    );
    verifiedPurchase = (orderCheck.rowCount ?? 0) > 0;
  }

  await db.query(
    `INSERT INTO public.product_reviews (
       product_id, author_name, author_email, rating, title, body,
       status, verified_purchase
     )
     VALUES ($1, $2, $3, $4, $5, $6, 'pending', $7)`,
    [
      productId,
      authorName,
      authorEmail,
      rating,
      title,
      body,
      verifiedPurchase,
    ],
  );

  return { accepted: true, status: "pending" };
}

/** Uncached admin listing of product reviews with optional filters. */
export async function listAdminReviews(filters?: {
  status?: string;
  productId?: string;
  rating?: number;
  search?: string;
}): Promise<AdminReviewRecord[]> {
  const db = getPool();
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (filters?.status && VALID_STATUSES.has(filters.status.trim())) {
    params.push(filters.status.trim());
    clauses.push(`r.status = $${params.length}`);
  }
  if (filters?.productId && filters.productId.trim()) {
    params.push(filters.productId.trim());
    clauses.push(`r.product_id = $${params.length}`);
  }
  if (filters?.rating && Number.isInteger(filters.rating)) {
    params.push(filters.rating);
    clauses.push(`r.rating = $${params.length}`);
  }
  if (filters?.search && filters.search.trim()) {
    params.push(`%${filters.search.trim()}%`);
    clauses.push(
      `(r.author_name ILIKE $${params.length} OR r.author_email ILIKE $${params.length} OR r.title ILIKE $${params.length} OR r.body ILIKE $${params.length} OR p.name ILIKE $${params.length})`,
    );
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const res = await db.query<ReviewRow>(
    `${REVIEW_SELECT}
     ${where}
     ORDER BY
       CASE r.status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END,
       r.created_at DESC`,
    params,
  );
  return res.rows.map(mapAdminReview);
}

/** Computes aggregate moderation and approved-rating metrics for the admin dashboard. */
export async function getAdminReviewStats(): Promise<AdminReviewStats> {
  const db = getPool();
  const res = await db.query<{
    total: number;
    pending: number;
    approved: number;
    rejected: number;
    avg_rating: number | string;
  }>(`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE status = 'pending')::int AS pending,
      COUNT(*) FILTER (WHERE status = 'approved')::int AS approved,
      COUNT(*) FILTER (WHERE status = 'rejected')::int AS rejected,
      COALESCE(
        ROUND(AVG(rating) FILTER (WHERE status = 'approved')::numeric, 1),
        0
      )::float AS avg_rating
    FROM public.product_reviews
  `);

  const row = res.rows[0];
  return {
    total: Number(row?.total ?? 0),
    pending: Number(row?.pending ?? 0),
    approved: Number(row?.approved ?? 0),
    rejected: Number(row?.rejected ?? 0),
    averageRating: Number(row?.avg_rating ?? 0),
  };
}

/** Creates a product review from the admin dashboard. */
export async function adminCreateReview(
  input: Record<string, unknown>,
): Promise<AdminReviewRecord> {
  const productId = validateProductId(input.productId);
  const authorName = validateAuthorName(input.authorName);
  const authorEmail = validateOptionalEmail(input.authorEmail);
  const rating = validateRating(input.rating);
  const title = validateOptionalTitle(input.title);
  const body = validateBody(input.body);
  const status = validateStatus(input.status, "approved");
  const verifiedPurchase = Boolean(input.verifiedPurchase);
  const adminReply = validateAdminReply(input.adminReply);

  const db = getPool();
  const productCheck = await db.query<{ id: string }>(
    "SELECT id FROM public.products WHERE id = $1",
    [productId],
  );
  if (!productCheck.rows[0]) {
    throw new ReviewDataError(404, `Product "${productId}" not found.`);
  }

  const inserted = await db.query<{ id: number }>(
    `INSERT INTO public.product_reviews (
       product_id, author_name, author_email, rating, title, body,
       status, verified_purchase, admin_reply, admin_replied_at
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, CASE WHEN $9 <> '' THEN NOW() ELSE NULL END)
     RETURNING id`,
    [
      productId,
      authorName,
      authorEmail,
      rating,
      title,
      body,
      status,
      verifiedPurchase,
      adminReply,
    ],
  );

  const rowRes = await db.query<ReviewRow>(
    `${REVIEW_SELECT} WHERE r.id = $1`,
    [inserted.rows[0].id],
  );

  revalidateReviewCache(productId);
  return mapAdminReview(rowRes.rows[0]);
}

/** Partially updates review content, moderation status, verified badge, or official reply. */
export async function adminUpdateReview(
  id: number,
  input: Record<string, unknown>,
): Promise<AdminReviewRecord> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new ReviewDataError(400, "Invalid review ID.");
  }

  const db = getPool();
  const existingRes = await db.query<ReviewRow>(
    `${REVIEW_SELECT} WHERE r.id = $1`,
    [id],
  );
  const current = existingRes.rows[0];
  if (!current) {
    throw new ReviewDataError(404, `Review #${id} not found.`);
  }

  const authorName =
    input.authorName !== undefined
      ? validateAuthorName(input.authorName)
      : current.author_name;
  const authorEmail =
    input.authorEmail !== undefined
      ? validateOptionalEmail(input.authorEmail)
      : current.author_email;
  const rating =
    input.rating !== undefined ? validateRating(input.rating) : toStar(current.rating);
  const title =
    input.title !== undefined
      ? validateOptionalTitle(input.title)
      : current.title;
  const body =
    input.body !== undefined ? validateBody(input.body) : current.body;
  const status =
    input.status !== undefined
      ? validateStatus(input.status, toStatus(current.status))
      : toStatus(current.status);
  const verifiedPurchase =
    input.verifiedPurchase !== undefined
      ? Boolean(input.verifiedPurchase)
      : current.verified_purchase;
  const replyChanged = input.adminReply !== undefined;
  const adminReply = replyChanged
    ? validateAdminReply(input.adminReply)
    : current.admin_reply;

  await db.query(
    `UPDATE public.product_reviews
     SET author_name = $2,
         author_email = $3,
         rating = $4,
         title = $5,
         body = $6,
         status = $7,
         verified_purchase = $8,
         admin_reply = $9,
         admin_replied_at = CASE
           WHEN $10::boolean = false THEN admin_replied_at
           WHEN $9 <> '' THEN NOW()
           ELSE NULL
         END,
         updated_at = NOW()
     WHERE id = $1`,
    [
      id,
      authorName,
      authorEmail,
      rating,
      title,
      body,
      status,
      verifiedPurchase,
      adminReply,
      replyChanged,
    ],
  );

  const updatedRes = await db.query<ReviewRow>(
    `${REVIEW_SELECT} WHERE r.id = $1`,
    [id],
  );

  revalidateReviewCache(current.product_id);
  return mapAdminReview(updatedRes.rows[0]);
}

/** Deletes a product review by numeric ID and invalidates related storefront caches. */
export async function adminDeleteReview(
  id: number,
): Promise<{ deleted: number }> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new ReviewDataError(400, "Invalid review ID.");
  }

  const db = getPool();
  const res = await db.query<{ id: number; product_id: string }>(
    "DELETE FROM public.product_reviews WHERE id = $1 RETURNING id, product_id",
    [id],
  );
  if (res.rowCount === 0) {
    throw new ReviewDataError(404, `Review #${id} not found.`);
  }

  revalidateReviewCache(res.rows[0].product_id);
  return { deleted: Number(res.rows[0].id) };
}

/** Maps ReviewDataError or unexpected failures to safe HTTP JSON responses. */
export function reviewErrorResponse(err: unknown): Response {
  if (err instanceof ReviewDataError) {
    return Response.json({ error: err.message }, { status: err.status });
  }
  console.error("Review API error:", err);
  return Response.json({ error: "Internal server error" }, { status: 500 });
}
