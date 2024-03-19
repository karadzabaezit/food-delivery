import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";

import "./globals.scss";

//zustand
import { CounterStoreProvider } from "@/shared/lib/providers/counter-store-provider";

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
        <CounterStoreProvider>
          <main className="mt-20">{children}</main>
        </CounterStoreProvider>
        <footer className="mt-auto">footer</footer>
      </body>
    </html>
  );
}
