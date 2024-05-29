import type { Metadata } from "next";
import { NextIntlClientProvider, useMessages } from "next-intl";

import "@/shared/styles/globals.scss";
import { Inter } from "next/font/google";

import TailwindIndicator from "@/components/TailwindIndicator";

//widgets
import Footer from "@/widgets/Footer";
import Header from "@/widgets/Navigation";
import Sidebar from "@/widgets/Sidebar";

const inter = Inter({ subsets: ["cyrillic"] });

interface Props {
  children: React.ReactNode;
  params: { locale: string };
}

export const metadata: Metadata = {
  title: "Khe khe",
};

export default function RootLayout({ children, params: { locale } }: Props) {
  const messages = useMessages();

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <Sidebar />
          <div className="mt-20 w-full md:mt-16">{children}</div>
          <Footer />
        </NextIntlClientProvider>
        <TailwindIndicator />
      </body>
    </html>
  );
}
