import { FC } from "react";

//components
import Delivery from "@/components/categories-bar-ui/Delivery";
import Sort from "@/components/categories-bar-ui/Sort";
import Tag from "@/components/categories-bar-ui/Tag";

import { ChevronRightIcon } from "@/icons";

interface Props {}
const tags = ["Все", "Бургеры", "Пиццы", "Супа", "Мангал"];

const Index: FC<Props> = () => {
  return (
    <nav className="flex h-16 items-center justify-between rounded-[14px] bg-gray-2 px-2 shadow-sm">
      <ul className="gap flex items-center">
        {tags.map((tag) => (
          <Tag key={tag} tag={tag} />
        ))}

        <li className="ml-2 flex cursor-pointer items-center gap-2.5 rounded-xl px-[18px] py-2 text-base leading-[200%] hover:bg-gray-1">
          <p>Еще</p>
          <ChevronRightIcon className="rotate-90" />
        </li>
      </ul>

      <div className="flex items-center gap-4">
        <Delivery />
        <Sort />
      </div>
    </nav>
  );
};
export default Index;
