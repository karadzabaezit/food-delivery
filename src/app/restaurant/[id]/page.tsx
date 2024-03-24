//widgets
import MenuSidebar from "@/widgets/Restaurant/MenuSidebar";
import Banner from "@/widgets/Restaurant/Banner";
import Card from "@/widgets/Restaurant/Card";
import Product from "@/widgets/Restaurant/Product";

export default function Home() {
  return (
    <main className=" box-content bg-gray-3">
      <div className="max-w-[1440px]  mx-auto">
        <div className="flex justify-between mt-28">
          <div className="flex flex-1 space-x-8 ">
            <MenuSidebar />
            <div className=" basis-[80%] text-bg-1">
              <Banner />
              <Product />
            </div>
          </div>
          <aside className=" right-32 top-48 min-h-[calc(100vh)] w-96 ml-8">
            <div className="sticky top-24 right-0  bg-accent">
              <Card />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
