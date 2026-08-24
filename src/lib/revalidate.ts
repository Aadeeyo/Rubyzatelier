import "server-only";
import { revalidatePath } from "next/cache";

/**
 * Revalidates every storefront page that's statically rendered and depends
 * on product, inventory, or publish-state changes. Both /shop and /shop/[collection]
 * are already dynamic (rendered fresh per request), so they don't strictly
 * need this - but / and /journal are static and go stale without it.
 */
export function revalidateStorefront() {
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/journal");
}
