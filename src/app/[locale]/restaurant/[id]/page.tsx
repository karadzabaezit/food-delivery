"use client";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

//jotai
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";

//widgets
import MenuSidebar from "@/widgets/RestaurantPage/MenuSidebar";
import Banner from "@/widgets/RestaurantPage/Banner";
import Product from "@/widgets/RestaurantPage/Product";
const Cart = dynamic(() => import("@/widgets/RestaurantPage/Cart"));

export default function Home() {
  const t = useTranslations();

  const [selectedItems, setSelectedItems] = useAtom(atoms.selectedItems);
  const addItem = (itemToAdd: any) => {
    const exists = selectedItems.find((item) => item.id === itemToAdd.id);
    if (exists) {
      const increasedCount = selectedItems.map((item) =>
        item.id === itemToAdd.id ? { ...item, count: item.count + 1 } : item,
      );
      setSelectedItems(increasedCount);
    } else setSelectedItems([...selectedItems, { ...itemToAdd, count: 1 }]);
  };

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

  return (
    <main className=" box-content bg-bg-2">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex justify-between px-4 py-8 xl:py-6">
          <div className="flex flex-1 space-x-8 xl:space-x-4">
            <MenuSidebar menuTitle={t("RestaurantPage.menu")} backTitle={t("Index.back")} />
            <div className="basis-[80%]">
              <Banner />
              <div className="mx-[-4px] mt-6 grid grid-cols-3 xl:mt-4">
                {items.map((item, index) => (
                  <Product key={index} item={item} addItem={addItem} addTitle={t("Index.add")} />
                ))}
              </div>
            </div>
          </div>
          <aside className="right-32 top-48 ml-8 w-80 xl:ml-4 xl:w-72">
            <div className="sticky right-0 top-24 ">
              <Cart clearTitle={t("Index.clear")} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
