import { FC } from "react";

import { SortIcon } from "@/icons";
import SortList from "./SortList";

interface Props {}

const Index: FC<Props> = () => {
  const sortList = [
    "Доверюсь вам",
    "С высоким рейтингом",
    "Быстрые",
    "Бюджетные",
    "Дорогие",
  ];
  return (
    //fix: change first div to button to make it focusable by default
    <div
      tabIndex={0}
      className="group relative z-10 flex cursor-pointer px-[18px] py-3 transition-all duration-150"
    >
      <div className="flex space-x-1">
        <SortIcon />
        <h6 className="font-normal">Сортировка</h6>
      </div>

      <SortList sortList={sortList} />
    </div>
  );
};
export default Index;
