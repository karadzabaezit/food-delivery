"use client";
import { useRouter } from "next/navigation";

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
  const router = useRouter();

  const handleRoute = (id: string) => {
    router.push(`/restaurant/${id}`);
  };
  return (
    //80px header,
    <main className="min-h-[calc(100vh-80px)]">
      <div className="mx-auto box-content max-w-[1440px] px-8 pt-12">
        <h1 className="mb-8 text-5xl font-bold">Популярные hret</h1>
        <div>
          <CategoriesBar />

          <div className="mt-8 grid grid-cols-4 gap-x-9 gap-y-10">
            {restaurantItems.map((item) => (
              <RestaurantItem
                key={item.id}
                item={item}
                handleRoute={handleRoute}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
