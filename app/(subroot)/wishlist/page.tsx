import SectionLayout from "@/layouts/sectionLayout";
import WishlistItems from "@/app/(subroot)/wishlist/wishlistItems";

export default function Page() {
  return (
    <SectionLayout>
      <div className="px-4 py-10 sm:px-8 lg:py-16">
        <h1 className="mb-8 text-center font-poppins text-[28px] font-medium text-[#141718] sm:text-[40px]">
          Wishlist
        </h1>
        <WishlistItems />
      </div>
    </SectionLayout>
  );
}
