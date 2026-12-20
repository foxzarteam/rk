"use client";

import { useEffect } from "react";
import { useCartProductsStore, useWishlistStore } from "@/stores/zustand";

export default function StoreHydration() {
  useEffect(() => {
    void useCartProductsStore.persist.rehydrate();
    void useWishlistStore.persist.rehydrate();
  }, []);

  return null;
}
