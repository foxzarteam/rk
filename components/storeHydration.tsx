"use client";

import { useEffect } from "react";
import { useCartProductsStore, useWishlistStore } from "@/stores/zustand";

export default function StoreHydration() {
  useEffect(() => {
    void useCartProductsStore.persist.rehydrate();
    void useWishlistStore.persist.rehydrate();

    // Keep the cart and wishlist in sync when they change in another tab.
    const syncFromOtherTab = (event: StorageEvent) => {
      if (event.key === "rk-cart" || event.key === null) {
        void useCartProductsStore.persist.rehydrate();
      }
      if (event.key === "rk-wishlist" || event.key === null) {
        void useWishlistStore.persist.rehydrate();
      }
    };

    window.addEventListener("storage", syncFromOtherTab);
    return () => window.removeEventListener("storage", syncFromOtherTab);
  }, []);

  return null;
}
