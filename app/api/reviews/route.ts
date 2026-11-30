import { parseJsonBody } from "@/lib/catalog-data";
import {
  getApprovedReviewsByProduct,
  getApprovedReviewsForCollection,
  reviewErrorResponse,
  submitPublicReview,
} from "@/lib/reviews-data";

/** Public endpoint returning approved product reviews (filtered by productId or category). */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId")?.trim();
    const category = searchParams.get("category")?.trim();

    const payload = productId
      ? await getApprovedReviewsByProduct(productId)
      : await getApprovedReviewsForCollection(category || undefined);

    return Response.json(payload, { status: 200 });
  } catch (err) {
    return reviewErrorResponse(err);
  }
}

/** Public endpoint accepting a new product review into the moderation queue. */
export async function POST(request: Request) {
  try {
    const body = await parseJsonBody(request);
    await submitPublicReview(body);
    return Response.json(
      {
        ok: true,
        message:
          "Thank you! Your review has been submitted and is awaiting moderation.",
      },
      { status: 201 },
    );
  } catch (err) {
    return reviewErrorResponse(err);
  }
}
