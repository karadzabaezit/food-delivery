import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";

import "@/shared/styles/globals.scss";

import Header from "@/widgets/Header";
import Footer from "@/widgets/Footer";

const roboto = Roboto_Mono({ subsets: ["latin"] });

type Children = Readonly<{ children: React.ReactNode }>;

export const metadata: Metadata = {
  title: "Khe khe",
};

export default function RootLayout({ children }: Children) {
  return (
    <html lang="en">
      {/* is modal open > overflow hidden */}
      <body className={roboto.className}>
        <Header />
        <div className="mt-20">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
