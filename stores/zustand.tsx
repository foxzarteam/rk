"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type ProductDetailProps = {
  showDetail: boolean;
  setShowDetail: (detail: boolean) => void;
};

export const useProductDetail = create<ProductDetailProps>()((set) => ({
  showDetail: false,
  setShowDetail: (detail) => set({ showDetail: detail }),
}));

export type CartProductItem = {
  id: number;
  image: {
    src: string;
    alt: string;
  };
  name: string;
  color: string;
  quantity: number;
  price: number;
};

export type WishlistProductItem = {
  id: number;
  image: {
    src: string;
    alt: string;
  };
  name: string;
  price: number;
};

function cartTotal(products: CartProductItem[]) {
  return products.reduce(
    (sum, product) => sum + product.quantity * product.price,
    0,
  );
}

type CartProductsStoreProps = {
  total: number;
  products: CartProductItem[];
  hydrated: boolean;
  addProduct: (product: Omit<CartProductItem, "quantity">, quantity?: number) => void;
  removeProduct: (productId: CartProductItem["id"]) => void;
  addProductQuantity: (productId: CartProductItem["id"]) => void;
  setProductQuantity: (productId: CartProductItem["id"], quantity: number) => void;
  updateTotal: () => void;
  setHydrated: (hydrated: boolean) => void;
};

export const useCartProductsStore = create<CartProductsStoreProps>()(
  persist(
    (set, get) => ({
      total: 0,
      products: [],
      hydrated: false,
      addProduct: (product, quantity = 1) => {
        set((state) => {
          const existing = state.products.find((item) => item.id === product.id);
          const products = existing
            ? state.products.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              )
            : [...state.products, { ...product, quantity }];
          return { products, total: cartTotal(products) };
        });
      },
      removeProduct: (productId) =>
        set((state) => {
          const products = state.products.filter(
            (product) => product.id !== productId,
          );
          return { products, total: cartTotal(products) };
        }),
      addProductQuantity: (productId) => {
        get().setProductQuantity(
          productId,
          (get().products.find((product) => product.id === productId)?.quantity ?? 0) + 1,
        );
      },
      setProductQuantity: (productId, quantity) =>
        set((state) => {
          const products = state.products.map((product) =>
            product.id === productId
              ? { ...product, quantity: Math.max(1, quantity) }
              : product,
          );
          return { products, total: cartTotal(products) };
        }),
      updateTotal: () =>
        set((state) => ({
          total: cartTotal(state.products),
        })),
      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: "rk-cart",
      skipHydration: true,
      partialize: (state) => ({ products: state.products, total: state.total }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);

type WishlistStoreProps = {
  products: WishlistProductItem[];
  hydrated: boolean;
  toggleProduct: (product: WishlistProductItem) => void;
  addProduct: (product: WishlistProductItem) => void;
  removeProduct: (productId: number) => void;
  setHydrated: (hydrated: boolean) => void;
};

export const useWishlistStore = create<WishlistStoreProps>()(
  persist(
    (set) => ({
      products: [],
      hydrated: false,
      toggleProduct: (product) =>
        set((state) => ({
          products: state.products.some((item) => item.id === product.id)
            ? state.products.filter((item) => item.id !== product.id)
            : [...state.products, product],
        })),
      addProduct: (product) =>
        set((state) => ({
          products: state.products.some((item) => item.id === product.id)
            ? state.products
            : [...state.products, product],
        })),
      removeProduct: (productId) =>
        set((state) => ({
          products: state.products.filter((item) => item.id !== productId),
        })),
      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: "rk-wishlist",
      skipHydration: true,
      partialize: (state) => ({ products: state.products }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
