import { useTranslations } from "next-intl";

//components
import RestaurantItem from "@/widgets/RestaurantItem";
import CategoriesBar from "@/widgets/CategoriesBar";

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

  return (
    <main className="min-h-[calc(100vh-336px)]">
      <div className="mx-auto box-content max-w-[1440px] px-8 pt-12 xl:pt-8">
        <h1 className="mb-8 text-5xl font-bold xl:mb-6 xl:text-4xl">{t("MainPage.heading")} </h1>
        <div>
          <CategoriesBar />
          <div className="-mx-4 mt-8 grid grid-cols-4 xl:grid-cols-3">
            {restaurantItems.map((item) => (
              <RestaurantItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
