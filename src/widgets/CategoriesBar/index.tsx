import { ChevronRightIcon } from "@/icons";
import { FC } from "react";

interface Props {}

const Index: FC<Props> = () => {
  const tags = ["Все", "Бургеры", "Пиццы", "Супа", "Мангал"];
  return (
    <nav className="flex h-16 items-center justify-between rounded-[14px] bg-gray-2 px-2 shadow-sm">
      <ul className="gap flex items-center">
        {tags.map((tag) => (
          <li
            key={tag}
            className="h-11 cursor-pointer rounded-xl px-[18px] py-2 text-xl leading-[120%]"
          >
            {tag}
          </li>
        ))}

        <li className="flex items-center  gap-2.5 text-xl">
          <p>Еще</p>
          <ChevronRightIcon className="rotate-90" />
        </li>
      </ul>

      <div className="flex items-center gap-4">
        <div className="flex px-[18px] py-3">
          <h6 className="font-medium">Доставка:&nbsp;</h6>
          <p className="flex gap-1">
            сейчас
            <ChevronRightIcon className="rotate-90" />
          </p>
        </div>
        <div>Sort</div>
      </div>
    </nav>
  );
};
export default Index;
