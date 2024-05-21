"use client";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

//components
import CategoriesBar from "@/widgets/CategoriesBar";
import RestaurantItem from "@/widgets/RestaurantItem";
import RestaurantItemSkeleton from "@/widgets/RestaurantItem/Skeleton";

const restaurantItems = [
  {
    id: Math.random() * 1000,
    title: "Lorem Ipsum",
    imgSrc:
      "https://images.unsplash.com/photo-1710007362468-e0f7556a0e15?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rank: "4.4 Average (200+)",
  },
  {
    id: Math.random() * 1000,
    title: "Lorem Ipsum",
    imgSrc:
      "https://images.unsplash.com/photo-1710007362468-e0f7556a0e15?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rank: "4.4 Average (200+)",
  },
  {
    id: Math.random() * 1000,
    title: "Lorem Ipsum",
    imgSrc:
      "https://images.unsplash.com/photo-1707343845208-a20c56d2c8ba?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rank: "4.4 Average (200+)",
  },
  {
    id: Math.random() * 1000,
    title: "Lorem Ipsum alo alo alo",
    imgSrc:
      "https://images.unsplash.com/photo-1710007362468-e0f7556a0e15?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rank: "4.4 Average (200+)",
  },
  {
    id: Math.random() * 1000,
    title: "Lorem Ipsum",
    imgSrc:
      "https://images.unsplash.com/photo-1710007362468-e0f7556a0e15?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rank: "4.4 Average (200+)",
  },

  {
    id: Math.random() * 1000,
    title: "Lorem Ipsum",
    imgSrc:
      "https://images.unsplash.com/photo-1707343845208-a20c56d2c8ba?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rank: "4.4 Average (200+)",
  },

  {
    id: Math.random() * 1000,
    title: "Lorem Ipsum",
    imgSrc:
      "https://images.unsplash.com/photo-1707343845208-a20c56d2c8ba?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rank: "4.4 Average (200+)",
  },
];

export default function Home() {
  const t = useTranslations();

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <main className="min-h-[calc(100vh-336px)]">
      <div className="mx-auto box-content max-w-[1440px] px-8 pt-12 2xl:pt-8 xl:px-5 xl:pt-6 md:px-4 md:pt-5">
        <h1 className="mb-8 text-5xl font-bold 2xl:mb-6 2xl:text-4xl md:mb-4 md:text-2xl">{t("MainPage.heading")} </h1>
        <div>
          <CategoriesBar />
          <div className="manual_grid_300 -mx-4 mt-8 md:-mx-2 md:mt-5">
            {isLoading
              ? Array(7)
                  .fill(0)
                  .map((item, index) => <RestaurantItemSkeleton key={index} />)
              : restaurantItems.map((item) => <RestaurantItem key={item.id} item={item} />)}
          </div>
        </div>
      </div>
    </main>
  );
}
