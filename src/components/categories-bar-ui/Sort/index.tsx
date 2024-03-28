import { FC } from "react";

import { SortIcon } from "@/icons";
import SortList from "./SortList";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";

interface Props { }

const Index: FC<Props> = () => {
  const sortList = ["Доверюсь вам", "С высоким рейтингом", "Быстрые", "Бюджетные", "Дорогие"];
  return (
    <Popover>
      <PopoverTrigger asChild >
        <button className="flex space-x-1">
          <SortIcon />
          <h6 className="font-normal">Сортировка</h6>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 shadow-xl rounded-[14px] overflow-hidden">
        <SortList sortList={sortList} />
      </PopoverContent>
    </Popover>

  );
};
export default Index;
