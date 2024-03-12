import { FC } from "react";
import { SortIcon } from "@/icons";

import Radio from "@/components/shared-ui/Radio";

interface Props {}

const Index: FC<Props> = () => {
  const ranking = [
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
      className="group relative flex cursor-pointer px-[18px] py-3"
    >
      <div className="flex gap-1">
        <SortIcon />
        <h6 className="font-normal">Сортировка</h6>
      </div>

      <div className="invisible absolute right-0 top-12 opacity-0 transition-all group-focus:visible group-focus:opacity-100">
        <div className="h-fit w-[340px] rounded-[14px] bg-bg-1 shadow-md">
          <div className="px-5 pt-[30px]">
            <h4 className="mb-2.5 text-xl font-bold tracking-wide">
              Какие показать сначала?
            </h4>
            <ul className="flex h-full w-full flex-col gap-3 text-start">
              {ranking.map((rank, idx) => (
                <li
                  key={idx}
                  className={`flex h-14 items-center gap-[18px] rounded-xl px-4 transition-all duration-150 hover:bg-onHover`}
                >
                  <Radio />
                  <p>{rank}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-gray-2 p-5">
            <button
              type="button"
              className="h-12 w-full rounded-[14px] bg-primary text-center"
            >
              Показать
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Index;
