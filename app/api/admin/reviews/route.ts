import {
  requireAdminAnyPermission,
  requireAdminPermission,
} from "@/lib/auth/admin";
import { parseJsonBody } from "@/lib/catalog-data";
import {
  adminCreateReview,
  getAdminReviewStats,
  listAdminReviews,
  reviewErrorResponse,
} from "@/lib/reviews-data";

/** Lists product reviews and moderation stats for the admin dashboard. */
export async function GET(request: Request) {
  const gate = await requireAdminAnyPermission([
    "reviews.read",
    "reviews.write",
  ]);
  if ("response" in gate) return gate.response;

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") ?? undefined;
    const productId = searchParams.get("productId") ?? undefined;
    const rawRating = searchParams.get("rating");
    const rating = rawRating ? Number(rawRating) : undefined;
    const search = searchParams.get("search") ?? undefined;

    const [reviews, stats] = await Promise.all([
      listAdminReviews({
        status,
        productId,
        rating: rating && Number.isInteger(rating) ? rating : undefined,
        search,
      }),
      getAdminReviewStats(),
    ]);

    return Response.json({ reviews, stats }, { status: 200 });
  } catch (err) {
    return reviewErrorResponse(err);
  }
}

/** Creates a review directly from the admin dashboard. */
export async function POST(request: Request) {
  const gate = await requireAdminPermission("reviews.write");
  if ("response" in gate) return gate.response;

  try {
    const body = await parseJsonBody(request);
    const review = await adminCreateReview(body);
    return Response.json({ review }, { status: 201 });
  } catch (err) {
    return reviewErrorResponse(err);
  }
}
