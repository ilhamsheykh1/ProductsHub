import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ShopProvider } from "@/context/ShopContext";

export const metadata: Metadata = {
  title: "ProductsHub",
  description: "Discover and shop products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ShopProvider>
          <Navbar />
          {children}
        </ShopProvider>
      </body>
    </html>
  );
}