"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export function ProductViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    track("product_view", { productSlug: slug });
  }, [slug]);

  return null;
}
