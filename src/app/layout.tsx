import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";

import "./globals.scss";

import Header from "@/widgets/Header";

const roboto = Roboto_Mono({ subsets: ["latin"] });

type Children = Readonly<{ children: React.ReactNode }>;

export const metadata: Metadata = {
  title: "Khe khe",
};

export default function RootLayout({ children }: Children) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <Header />
        <main className="mt-20">{children}</main>
        <footer className="mt-auto">footer</footer>
      </body>
    </html>
  );
}
