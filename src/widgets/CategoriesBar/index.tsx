import { FC } from "react";

//components
import DeliveryTime from "@/components/categories-bar-ui/DeliveryTime";
import Sort from "@/components/categories-bar-ui/Sort";
import Tags from "@/components/categories-bar-ui/Tags";

interface Props {}
const tags = ["Все", "Бургеры", "Пиццы", "Супа", "Мангал"];

const Index: FC<Props> = () => {
  return (
    <nav className="flex h-16 items-center justify-between space-x-10 rounded-[14px] bg-gray-2 px-2 shadow-sm">
      <Tags tags={tags} />

      <div className="flex items-center space-x-4">
        <DeliveryTime />
        <Sort />
      </div>
    </nav>
  );
};
export default Index;
