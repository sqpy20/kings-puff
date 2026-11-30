import Image from "next/image";
import Link from "next/link";
import {
  type Badge,
  type Product,
  bgClass,
  formatPrice,
} from "@/lib/catalog";
import { isOptimizableImage } from "@/lib/media";
import AddToBag from "./add-to-bag";
import { StarRating } from "./star-rating";

export const badgeClass: Record<Badge, string> = {
  "New arrival": "bg-lime",
  Featured: "bg-ink text-white",
  "Limited stock": "bg-cream",
  Available: "bg-teal",
};

export function ProductArt({
  product,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  className = "object-cover",
  priority = false,
  eager = false,
}: {
  product: Product;
  sizes?: string;
  className?: string;
  priority?: boolean;
  eager?: boolean;
}) {
  return (
    <Image
      src={product.image}
      alt={product.name}
      fill
      sizes={sizes}
      preload={priority}
      loading={priority || eager ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      unoptimized={!isOptimizableImage(product.image)}
      className={className}
    />
  );
}

export default function ProductCard({
  product,
  meta = product.meta,
  priority = false,
  eager = false,
}: {
  product: Product;
  /** Override the catalogue text, e.g. to prefix the category name. */
  meta?: string;
  priority?: boolean;
  eager?: boolean;
}) {
  const color = product.categoryColor ?? "pink";
  const href = `/products/${product.id}`;
  return (
    <li className="group relative isolate flex flex-col overflow-hidden rounded-[20px] bg-white sm:rounded-3xl">
      <div
        className={`relative aspect-square overflow-hidden ${bgClass[color]}`}
      >
        {product.badge && (
          <span
            className={`absolute top-3 left-3 z-10 inline-flex h-[26px] items-center rounded-full px-2.5 text-[10px] font-bold tracking-[0.1em] uppercase shadow-sm ring-1 ring-ink/10 sm:top-[18px] sm:left-[18px] sm:h-[29px] sm:px-[13px] sm:text-[11.5px] ${badgeClass[product.badge]}`}
          >
            {product.badge}
          </span>
        )}
        <ProductArt
          product={product}
          priority={priority}
          eager={eager}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col px-3.5 pt-3.5 pb-4 sm:px-[18px] sm:pt-4 sm:pb-[22px]">
        <h3
          title={product.name}
          className="truncate text-[17px] leading-[1.3] font-semibold tracking-[0.01em] sm:text-[21px] sm:leading-7 lg:text-lg xl:text-[21px]"
        >
          <Link
            href={href}
            className="underline-offset-4 group-hover:underline after:absolute after:inset-0 after:z-20"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-[7px] line-clamp-3 text-[13px] leading-[22px] text-[#666] sm:text-sm sm:leading-[22px]">
          {meta}
        </p>
        {product.reviewCount && product.reviewCount > 0 && product.averageRating ? (
          <div className="mt-2 flex items-center gap-1.5 text-xs font-bold text-ink/80">
            <StarRating rating={product.averageRating} size="sm" />
            <span className="tabular-nums">
              {product.averageRating.toFixed(1)}
            </span>
            <span className="font-medium text-[#666]">
              ({product.reviewCount})
            </span>
          </div>
        ) : null}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-2.5 pt-[17px]">
          <span className="text-lg font-medium sm:text-[22px]">
            {formatPrice(product.price)}
          </span>
          <AddToBag
            id={product.id}
            className="relative z-30 h-10 rounded-[10px] bg-pink px-3.5 text-sm font-bold sm:h-[43px] sm:px-[18px] sm:text-[15.5px]"
          />
        </div>
      </div>
    </li>
  );
}
