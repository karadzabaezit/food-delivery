import { FC } from "react";

//components
import DeliveryTime from "@/components/categories-bar-ui/DeliveryTime";
import Sort from "@/components/categories-bar-ui/Sort";
import Tags from "@/components/categories-bar-ui/Tags";
import { createCounterStore } from "@/shared/lib/stores/counter-store";


interface Props {}
const tags = ["Все", "Бургеры", "Пиццы", "Супа", "Мангал"];

const Index: FC<Props> = () => {
  const counter = createCounterStore({ count: 23 })
  console.log('counterx2', counter.getState)

  return (
    <nav className="flex h-16 items-center justify-between gap-1 rounded-[14px] bg-gray-2 px-2 shadow-sm">
      <Tags tags={tags} />

      <div className="flex items-center gap-4">
        <DeliveryTime />
        <Sort />
      </div>
    </nav>
  );
};
export default Index;
