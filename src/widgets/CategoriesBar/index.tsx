"use client";
import { FC } from "react";
import { useTranslations } from "next-intl";

//components
import DeliveryTime from "@/components/categories-bar-ui/DeliveryTime";
import Sort from "@/components/categories-bar-ui/Sort";
import Tags from "@/components/categories-bar-ui/Tags";

interface Props { }
const tags = ["Все", "Бургеры", "Пиццы", "Супа", "Мангал"];

const Index: FC<Props> = () => {
  const t = useTranslations();

  return (
    <nav className="flex h-16 items-center justify-between  space-x-10 rounded-[14px] bg-gray-2 pl-2 pr-4 shadow-sm">
      <Tags tags={tags} />

      <div className="flex items-center space-x-4">
        <DeliveryTime t={t} />
        <Sort t={t} />
      </div>
    </nav>
  );
};
export default Index;
