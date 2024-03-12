import { FC } from "react";

//components
import Search from "@/components/navigation-ui/Search";
import Regions from "@/components/navigation-ui/Cities";
import Language from "@/components/navigation-ui/Language";
import Profile from "@/components/navigation-ui/Profile";

interface Props {}

const cities = ["Turkmenabat", "Sakar", "Seydi", "Kerki"];

const Index: FC<Props> = () => {
  return (
    <header className="flex h-20 w-full items-center justify-between gap-10 px-5 py-4 shadow-md">
      <div className="flex items-center gap-3">
        <div className="text-[24px]">logo</div>
        <Search />
        <Regions cities={cities} />
      </div>
      <div className="flex items-center gap-4">
        <Language />
        <Profile />
      </div>
    </header>
  );
};
export default Index;
