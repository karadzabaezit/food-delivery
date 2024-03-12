//components
import RestaurantItem from "@/widgets/RestaurantItem";
import CategoriesBar from "@/widgets/CategoriesBar";

export default function Home() {
  return (
    <main className="">
      <div className="mx-auto box-content max-w-[1400px] px-[120px] pt-12">
        <h1 className="mb-8 text-5xl font-bold">Популярные hret</h1>
        <div>
          <CategoriesBar />
          <RestaurantItem />
        </div>
      </div>
    </main>
  );
}
