import { FC } from "react";

//components
import Search from "@/components/navigation-ui/Search";
import Regions from "@/components/navigation-ui/Regions";

import { EarthIcon, ProfileIcon } from "@/icons";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <header className="flex h-20 w-full items-center justify-between gap-10 px-5 py-4 shadow-md">
      <div className="flex items-center gap-3">
        <div className="text-[24px] ">logo</div>
        <Search />
        <Regions />
      </div>
      <div className="flex items-center gap-4">
        <div className="flex min-w-14 cursor-pointer flex-col items-center gap-1 rounded-md text-xs text-text-2 ">
          <EarthIcon width={20} height={20} />
          <p>Русский</p>
        </div>
        <div className="box-content h-7 rounded-full bg-gray-1 p-2 ">
          <ProfileIcon className=" fill-bg-1" />
        </div>
      </div>
    </header>
  );
};
export default Index;
