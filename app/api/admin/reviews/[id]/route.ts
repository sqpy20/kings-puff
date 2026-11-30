import { requireAdminPermission } from "@/lib/auth/admin";
import { parseJsonBody } from "@/lib/catalog-data";
import {
  adminDeleteReview,
  adminUpdateReview,
  reviewErrorResponse,
} from "@/lib/reviews-data";

type Params = { params: Promise<{ id: string }> };

/** Updates a review's moderation status, details, or official store reply. */
export async function PATCH(request: Request, { params }: Params) {
  const gate = await requireAdminPermission("reviews.write");
  if ("response" in gate) return gate.response;

  try {
    const { id } = await params;
    const body = await parseJsonBody(request);
    const review = await adminUpdateReview(Number(id), body);
    return Response.json({ review }, { status: 200 });
  } catch (err) {
    return reviewErrorResponse(err);
  }
}

/** Permanently deletes a review from the database. */
export async function DELETE(_request: Request, { params }: Params) {
  const gate = await requireAdminPermission("reviews.write");
  if ("response" in gate) return gate.response;

  try {
    const { id } = await params;
    const result = await adminDeleteReview(Number(id));
    return Response.json(result, { status: 200 });
  } catch (err) {
    return reviewErrorResponse(err);
  }
}
