"use client";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import useProductItem from "@/hooks/useProductItem";
//widgets
import Banner from "@/widgets/RestaurantPage/Banner";
import MenuSidebar from "@/widgets/RestaurantPage/MenuSidebar";
import Product from "@/widgets/RestaurantPage/Product";
const Cart = dynamic(() => import("@/widgets/RestaurantPage/Cart"), { ssr: false });
import ProductSkeleton from "@/widgets/RestaurantPage/Product/Skeleton";

const items = [
  {
    id: 1,
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia, nulla?",
    gramm: 800,
    price: 500,
  },
  {
    id: 2,
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia, nulla?",
    gramm: 800,
    price: 600,
  },
  {
    id: 3,
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia, nulla?",
    gramm: 800,
    price: 543,
  },
  {
    id: 4,
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia, nulla?",
    gramm: 800,
    price: 760,
  },
  {
    id: 5,
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia, nulla?",
    gramm: 800,
    price: 980,
  },
  {
    id: 6,
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia, nulla?",
    gramm: 800,
    price: 450,
  },
  {
    id: 7,
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia, nulla?",
    gramm: 800,
    price: 330,
  },
];

export default function Home() {
  const t = useTranslations();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const { addItem } = useProductItem();

  return (
    <main className="box-content bg-bg-2">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex justify-between px-4 py-8 2xl:py-6 md:px-3 md:py-4">
          <div className="flex flex-1 space-x-8 2xl:space-x-4 md:space-x-0">
            <MenuSidebar menuTitle={t("RestaurantPage.menu")} backTitle={t("Index.back")} classes="md:hidden" />
            <div className="basis-[80%] md:basis-full">
              <Banner />
              <div className="manual_grid_220 mx-[-4px] mt-6 2xl:mt-4 md:w-full">
                {isLoading
                  ? Array(7)
                      .fill(0)
                      .map((item, index) => <ProductSkeleton key={index} />)
                  : items.map((item) => (
                      <Product
                        key={Math.random() + 1000}
                        item={item}
                        addItem={() => addItem(item)}
                        addTitle={t("Index.add")}
                      />
                    ))}
              </div>
            </div>
          </div>
          <aside className="right-32 top-48 ml-8 w-80 2xl:ml-4 2xl:w-72 xl:hidden">
            <div className="sticky right-0 top-24">
              <Cart t={t} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
