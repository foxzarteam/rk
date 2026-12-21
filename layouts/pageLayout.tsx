// ui
import Navbar from "@/ui/navbar";
import Footer from "@/ui/footer";
import WhatsAppButton from "@/ui/whatsappButton";
import CartBar from "@/ui/cartBar";

// hooks
import { RootContextProvider } from "@/hooks/rootContext";
import StoreHydration from "@/components/storeHydration";

interface PageLayoutProps {
  root: boolean;
  children: React.ReactNode;
}

export default function PageLayout({ root, children }: PageLayoutProps) {
  return (
    <>
      <StoreHydration />
      <RootContextProvider root={root}>
        <Navbar />
      </RootContextProvider>
      <main className="min-h-[60vh] w-full overflow-x-hidden">{children}</main>
      <Footer />
      <WhatsAppButton />
      <CartBar />
    </>
  );
}
