"use client";
import { FC } from "react";
import { useRouter } from "next/navigation";

//components
import Search from "@/components/navigation-ui/Search";
import Regions from "@/components/navigation-ui/Cities";
import Language from "@/components/navigation-ui/Language";
import MiniBucket from "@/components/navigation-ui/MiniBucket";
import Profile from "@/components/navigation-ui/Profile";

interface Props { }

const cities = ["Turkmenabat", "Sakar", "Seydi", "Kerki"];

const Index: FC<Props> = () => {
  const router = useRouter();
  return (
    <header className="fixed top-0 z-50 flex h-20 w-full items-center justify-between space-x-10 bg-bg-1 px-5 py-4 shadow-md">
      <div className="flex items-center space-x-3 ">
        <button type="button" onClick={() => router.push("/")}>
          <div className="text-[24px]">logo</div>
        </button>
        <Search />
        <Regions cities={cities} />
      </div>
      <div className="flex items-center space-x-4">
        <Language />
        <MiniBucket />
        <Profile />
      </div>
    </header>
  );
};
export default Index;
