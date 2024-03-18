import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";

import "./globals.scss";

import Header from "@/widgets/Header";
import ModalWrapper from '@/components/shared-ui/ModalWrapper'

const roboto = Roboto_Mono({ subsets: ["latin"] });

type Children = Readonly<{ children: React.ReactNode }>;

export const metadata: Metadata = {
  title: "Khe khe",
};

export default function RootLayout({ children }: Children) {
  return (
    <html lang="en">
      {/* is modal open > overflow hidden */}
      <body className={roboto.className} style={{ overflow: 'hidden' }}>
        <Header />
        <main className="mt-20">{children}</main>
        <footer className="mt-auto">footer</footer>
      </body>
    </html>
  );
}
