"use client";
import { FC } from "react";
import { useTranslations } from "next-intl";

//components
import DeliveryTime from "@/components/categories-bar-ui/DeliveryTime";
import Sort from "@/components/categories-bar-ui/Sort";
import Tags from "@/components/categories-bar-ui/Tags";

interface Props {}
const tags = ["Все", "Бургеры", "Пиццы", "Супа", "Мангал", "Донер", "Морепродукты", "Торты", "Печёное"];

const Index: FC<Props> = () => {
  const t = useTranslations();

  return (
    <nav className="flex h-16 items-center justify-between space-x-6 rounded-[14px] bg-gray-2 pl-2 pr-4 shadow-sm 2xl:h-14 md:h-12 md:space-x-4 sm:space-x-2 sm:pl-0 sm:pr-2">
      <Tags tags={tags} t={t} />
      <div className="flex items-center">
        <DeliveryTime t={t} />
        <Sort t={t} />
      </div>
    </nav>
  );
};
export default Index;
