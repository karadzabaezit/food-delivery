import { FC } from "react";

import { SearchIcon } from "@/icons";

interface Props {
  searchTitle: string;
  searchPlaceholder: string;
}

const Index: FC<Props> = ({ searchTitle, searchPlaceholder }) => {
  return (
    <div className="flex max-w-fit overflow-hidden rounded-[14px] border-2 border-primary">
      <label className="flex items-center space-x-2.5 px-2.5 py-3 xl:space-x-1.5 xl:p-1.5">
        <SearchIcon className="fill-text-4" />
        <input type="text" placeholder={searchPlaceholder} className="outline-none" />
      </label>
      <button className="bg-primary px-4 py-2 font-medium">{searchTitle}</button>
    </div>
  );
};
export default Index;
