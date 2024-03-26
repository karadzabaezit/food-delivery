//widgets
import MenuSidebar from "@/widgets/Restaurant/MenuSidebar";
import Banner from "@/widgets/Restaurant/Banner";
import Cart from "@/widgets/Restaurant/Cart";
import Product from "@/widgets/Restaurant/Product";

export default function Home() {
  return (
    <main className=" box-content bg-bg-2">
      <div className="max-w-[1440px]  mx-auto">
        <div className="flex justify-between pt-8 px-4">
          <div className="flex flex-1 space-x-8 ">
            <MenuSidebar />
            <div className="basis-[80%]">
              <Banner />
              <div className="grid grid-cols-3 gap-2 mt-6">
                {Array.from({ length: 10 }).map((_, index) => (
                  <Product key={index} />
                ))}
              </div>
            </div>
          </div>
          <aside className="right-32 top-48 w-80 ml-8">
            <div className="sticky top-24 right-0 ">
              <Cart />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
