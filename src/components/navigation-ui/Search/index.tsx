import { FC } from "react";

import { SearchIcon } from "@/icons";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <div className="group flex max-w-[380px] overflow-hidden rounded-[14px] border-2 border-primary">
      <label className="flex items-center space-x-2.5 px-2.5 py-3">
        <SearchIcon className="fill-text-4" />
        <input
          type="text"
          placeholder="Поиск фавфафывцуй"
          className="outline-none "
        />
      </label>
      <button className="bg-primary px-6 py-3 font-medium">Поиск</button>
    </div>
  );
};
export default Index;
