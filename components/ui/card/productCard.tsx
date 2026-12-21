"use client";

// package
import React from "react";
import { default as NextImage, ImageProps as NextImageProps } from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { VariantProps, cva } from "class-variance-authority";

// ui
import ButtonPrimitive, { ButtonProps } from "@/ui/button";
import Text, { TextProps } from "@/ui/text";
import { StarIcon, WishlistIcon } from "@/ui/assets/svg";
import QuantityStepper from "@/ui/quantityStepper";
// lib
import { cn, formatCurrency, formatRating } from "@/lib/utils";

// hooks
import {
  ProductCardProvider,
  useProductCardContext,
} from "@/hooks/productCardContext";

// stores
import { useCartProductsStore, useWishlistStore } from "@/stores/zustand";
import { useMounted } from "@/hooks/useMounted";

export type ProductDataProps = {
  data: {
    id: number;
    image: {
      src: string;
      alt: string;
    };
    name: string;
    rating: number;
    price: number;
    description: string;
  };
};

interface RootProps
  extends React.HTMLAttributes<HTMLDivElement>,
    ProductDataProps {}

const Root: React.FC<RootProps> = ({ data, className, children, ...props }) => {
  return (
    <ProductCardProvider data={data}>
      <div className={cn("grid grid-cols-1 gap-3", className)} {...props}>
        {children}
      </div>
    </ProductCardProvider>
  );
};

type ThumbnailProps = React.PropsWithChildren<{ className?: string }>;

const Thumbnail: React.FC<ThumbnailProps> = ({ className, children }) => {
  return (
    <div
      className={cn(
        "group relative flex h-[180px] w-full flex-col justify-between overflow-hidden bg-[#F3F5F7] p-2 sm:h-[240px] sm:p-3.5 md:h-[280px] lg:h-[308px]",
        className,
      )}
    >
      {children}
    </div>
  );
};

const ThumbnailBadge: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <div className="z-10 flex items-start justify-between">{children}</div>
  );
};

type BadgeVariants = VariantProps<typeof badgeVariants>;

const badgeVariants = cva(
  "w-fit rounded px-2 py-0.5 font-inter text-[10px] font-bold uppercase sm:px-3.5 sm:py-1 sm:text-sm md:text-base",
  {
    variants: {
      intent: {
        default: "bg-[#0B3D91] text-white",
        discount: "bg-[#FFDE21] text-[#141718]",
      },
    },
    defaultVariants: {
      intent: "default",
    },
  },
);

interface BadgeProps
  extends BadgeVariants,
    React.HTMLAttributes<HTMLDivElement> {}

const Badge: React.FC<BadgeProps> = ({
  intent,
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn(badgeVariants({ intent, className }))} {...props}>
      {children}
    </div>
  );
};

const SaveRibbon: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={cn(
        "absolute left-2 top-0 z-10 flex w-9 flex-col items-center bg-[#0866FF] pb-2.5 pt-1.5 text-center font-inter text-[10px] font-bold leading-[1.15] text-white sm:left-3 sm:w-11 sm:pb-3 sm:pt-2 sm:text-xs",
        className,
      )}
      style={{
        clipPath:
          "polygon(0 0, 100% 0, 100% 100%, 87.5% 90%, 75% 100%, 62.5% 90%, 50% 100%, 37.5% 90%, 25% 100%, 12.5% 90%, 0 100%)",
      }}
      aria-label="Save 37%"
    >
      <span>Save</span>
      <span>37%</span>
    </div>
  );
};

type WishlistButtonProps = React.HTMLAttributes<HTMLButtonElement>;

const WishlistButton: React.FC<WishlistButtonProps> = ({
  className,
  onClick,
  ...props
}) => {
  const product = useProductCardContext();
  const mounted = useMounted();
  const isSaved = useWishlistStore((state) =>
    state.products.some((item) => item.id === product.id),
  );
  const saved = mounted && isSaved;
  const toggleProduct = useWishlistStore((state) => state.toggleProduct);

  return (
    <button
      type="button"
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      aria-pressed={saved}
      className={cn(
        "shadow-[rgba(15, 15, 15, 0.12)] ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition-colors duration-100 ease-out",
        className,
      )}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleProduct({
          id: product.id,
          image: product.image,
          name: product.name,
          price: product.price,
        });
        onClick?.(event);
      }}
      {...props}
    >
      <WishlistIcon
        className="h-5 w-5"
        fill={saved ? "#FFDE21" : "none"}
        stroke="#141718"
      />
    </button>
  );
};

const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
  return <ButtonPrimitive {...props}>{children}</ButtonPrimitive>;
};

const WishlistAction: React.FC = () => {
  const product = useProductCardContext();
  const mounted = useMounted();
  const isSaved = useWishlistStore((state) =>
    state.products.some((item) => item.id === product.id),
  );
  const saved = mounted && isSaved;
  const toggleProduct = useWishlistStore((state) => state.toggleProduct);

  return (
    <ButtonPrimitive
      type="button"
      variant="ghost"
      width="full"
      fontSize="sm"
      aria-pressed={saved}
      className="flex items-center justify-center gap-1 border border-[#141718] lg:text-base"
      onClick={() =>
        toggleProduct({
          id: product.id,
          image: product.image,
          name: product.name,
          price: product.price,
        })
      }
    >
      <WishlistIcon
        fill={saved ? "#FFDE21" : "none"}
        stroke="#141718"
        className="h-5 w-5"
      />
      {saved ? "In wishlist" : "Wishlist"}
    </ButtonPrimitive>
  );
};

const AddToCart: React.FC<ButtonProps> = ({ className, children }) => {
  const product = useProductCardContext();
  const addProduct = useCartProductsStore((state) => state.addProduct);
  const mounted = useMounted();
  const hydrated = useCartProductsStore((state) => state.hydrated);
  const quantity = useCartProductsStore(
    (state) =>
      state.products.find((item) => item.id === product.id)?.quantity ?? 0,
  );

  if (mounted && hydrated && quantity > 0) {
    return (
      <QuantityStepper
        productId={product.id}
        productName={product.name}
        quantity={quantity}
        className={className?.includes("mt-2") ? "mt-2" : undefined}
      />
    );
  }

  return (
    <ButtonPrimitive
      type="button"
      width="full"
      fontSize="sm"
      aria-label={`Add ${product.name} to cart`}
      className={cn(
        "flex items-center justify-center gap-2 rounded-lg px-3 py-2",
        className,
      )}
      onClick={() => {
        addProduct({
          id: product.id,
          image: product.image,
          name: product.name,
          price: product.price,
          color: "Standard",
        });
      }}
    >
      <ShoppingCart className="h-4 w-4" aria-hidden="true" />
      {children || "Add to cart"}
    </ButtonPrimitive>
  );
};

type ImageProps = Omit<NextImageProps, "src" | "alt" | "width" | "height">;

const Image: React.FC<ImageProps> = ({ className, ...props }) => {
  const { image } = useProductCardContext();

  return (
    <span className="absolute inset-0">
      <NextImage
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 231px"
        className={cn("z-0 bg-white object-contain", className)}
        {...props}
      />
    </span>
  );
};

const Content: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn("space-y-1", className)} {...props}>
      {children}
    </div>
  );
};

type RatingsProps = {
  className?: string;
};

const Ratings: React.FC<RatingsProps> = ({ className }) => {
  const { rating } = useProductCardContext();

  return (
    <div className="flex gap-0.5">
      {formatRating(rating).map((rating) => (
        <StarIcon key={rating} className={cn("h-4 w-4", className)} />
      ))}
    </div>
  );
};

type NameProps = Omit<TextProps, "children">;

const Name: React.FC<NameProps> = ({ className, ...props }) => {
  const { name } = useProductCardContext();

  return (
    <Text
      weight={600}
      color="black/800"
      className={cn("line-clamp-1", className)}
      {...props}
    >
      {name}
    </Text>
  );
};

type PriceProps = Omit<TextProps, "children">;

const Price: React.FC<PriceProps> = ({ className, ...props }) => {
  const { price } = useProductCardContext();

  return (
    <Text
      size="sm"
      weight={600}
      color="black/800"
      className={cn("line-clamp-1", className)}
      {...props}
    >
      {formatCurrency(price)}
    </Text>
  );
};

type DescriptionProps = Omit<TextProps, "children">;

const Description: React.FC<DescriptionProps> = ({ className, ...props }) => {
  const { description } = useProductCardContext();

  return (
    <Text
      size="xs"
      weight={400}
      color="gray"
      className={cn(className)}
      {...props}
    >
      {description}
    </Text>
  );
};

export {
  Root,
  Thumbnail,
  ThumbnailBadge,
  Badge,
  SaveRibbon,
  WishlistButton,
  WishlistAction,
  AddToCart,
  Image,
  Button,
  Content,
  Ratings,
  Name,
  Price,
  Description,
};
