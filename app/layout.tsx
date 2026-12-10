import type { Metadata } from "next";
import "./globals.css";
import HeaderComponent from "@/components/layout/header/HeaderComponent";
import FooterComponent from "@/components/layout/FooterComponent";
import type { Viewport } from "next";
import { jost, audioWide } from "@/config/fonts";
import { Toaster } from "sonner";
import { CartProvider } from "@/services/context/CartContext";

export const metadata: Metadata = {
  title: "shop",
  description: "shop",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${audioWide.variable} ${jost.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="font-jost antialiased min-h-dvh flex flex-col">
        <CartProvider>
          <HeaderComponent />
          <div className="min-h-[69.9vh] overflow-y-auto motion-safe:scroll-smooth">
            {children}
          </div>
        </CartProvider>
        <FooterComponent />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
