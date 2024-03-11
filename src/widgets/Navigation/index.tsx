import { FC } from "react";

import Search from "@/components/navigation/Search";
import Regions from "@/components/navigation/Regions";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <header className="flex h-20 w-full items-center justify-between gap-10 px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="text-[24px] ">logo</div>
        <Search />
        <Regions />
      </div>
      <div className="flex gap-4">
        <div>language</div>
        <div>profile</div>
      </div>
    </header>
  );
};
export default Index;
