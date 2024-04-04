import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";
import { NextIntlClientProvider, useMessages } from "next-intl";
import "@/shared/styles/globals.scss";

import Header from "@/widgets/Navigation";
import Footer from "@/widgets/Footer";

const roboto = Roboto_Mono({ subsets: ["cyrillic"] });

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
      <body className={roboto.className}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <div className="mt-20">{children}</div>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
