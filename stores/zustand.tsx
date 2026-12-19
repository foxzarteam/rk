"use client";

// package
import { create } from "zustand";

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

type CartProductsStoreProps = {
  total: number;
  products: CartProductItem[];
  addProduct: (product: CartProductItem) => void;
  removeProduct: (productId: CartProductItem["id"]) => void;
  addProductQuantity: (productId: CartProductItem["id"]) => void;
  updateTotal: () => void;
};

export const useCartProductsStore = create<CartProductsStoreProps>()(
  (set, get) => ({
    total: 7900,
    products: [
      {
        id: 1,
        image: {
          src: "/images/cement-1.jpg",
          alt: "OPC Cement 50kg Bag",
        },
        name: "OPC Cement 50kg Bag",
        quantity: 2,
        price: 380,
        color: "50 kg",
      },
      {
        id: 2,
        image: {
          src: "/images/paints-1.jpg",
          alt: "Interior Emulsion Paint 20L",
        },
        name: "Interior Emulsion Paint 20L",
        quantity: 1,
        price: 4200,
        color: "White",
      },
      {
        id: 3,
        image: {
          src: "/images/tiles-1.jpg",
          alt: "Ceramic Floor Tiles 2x2 ft",
        },
        name: "Ceramic Floor Tiles 2x2 ft",
        quantity: 3,
        price: 980,
        color: "Glossy",
      },
    ],
    addProduct: (product) => {
      set((state) => ({ ...state, products: [...state.products, product] }));
      get().updateTotal();
    },
    removeProduct: (productId) =>
      set((state) => ({
        ...state,
        products: state.products.filter((product) => product.id !== productId),
      })),
    addProductQuantity: (productId) => {
      set((state) => ({
        ...state,
        products: state.products.map((product) => {
          if (product.id === productId) {
            return { ...product, quantity: (product.quantity += 1) };
          }

          return product;
        }),
      }));
      get().updateTotal();
    },
    updateTotal: () =>
      set((state) => ({
        ...state,
        total: state.products.reduce(
          (acc, product) => acc + product.quantity * product.price,
          0,
        ),
      })),
  }),
);
