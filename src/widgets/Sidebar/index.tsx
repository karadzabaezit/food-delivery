"use client";
//jotai
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";
//next+react
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { FC, useState } from "react";

import useChangeLanguage from "@/hooks/useChangeLanguage";
//widgets
import Overlap from "@/widgets/Sidebar/Overlap";
import OverlapList from "@/widgets/Sidebar/Overlap/OverlapList";
//components
import { BucketIcon, CloseIcon, EarthIcon, ExitIcon, LocationIcon, ProfileIcon } from "@/icons";
import MiniDishesCount from "@/components/navigation-ui/TotalDishesCount";

interface Props {
  isAuth?: boolean;
}

const Index: FC<Props> = ({ isAuth = true }) => {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  const [selectedCity, setSelectedCity] = useAtom(atoms.selectedCity);
  const [overlap, setOverlap] = useState("");

  const { languageTitle, handleChange } = useChangeLanguage();

  const t = useTranslations();

  const sidebarList = [
    {
      title: t("Index.profile"),
      icon: <ProfileIcon className="h-5 w-5" />,
      onClick: handleToProfile,
      authRequired: true,
    },
    {
      title: t("Index.bucket"),
      icon: <BucketIcon className="h-5 w-5" />,
      onClick: handleToBucket,
      authRequired: true,
      miniDishesCount: <MiniDishesCount className="relative -right-20" />,
    },
    {
      title: selectedCity ? `${t("Index.city")}: ${selectedCity}` : t("Index.chooseCity"),
      icon: <LocationIcon className="h-5 w-5" />,
      onClick: () => setOverlap("cities"),
      authRequired: false,
    },
    {
      title: `${t("Index.language")}: ${languageTitle}`,
      icon: <EarthIcon className="h-5 w-5" />,
      onClick: () => setOverlap("language"),
      authRequired: false,
    },
    { title: t("Index.logout"), icon: <ExitIcon className="h-5 w-5" />, onClick: handleClose, authRequired: true },
  ];
  const authList = (() => (!isAuth ? sidebarList.filter((item) => item.authRequired === false) : sidebarList))();

  function handleToProfile() {
    router.push("/profile");
    setIsSidebarOpen(false);
  }
  function handleToBucket() {
    router.push("/bucket");
    setIsSidebarOpen(false);
  }
  function handleCitySelect(item: string) {
    setSelectedCity(item);
    setOverlap("");
  }
  function handleClose() {
    setIsSidebarOpen(false);
    setOverlap("");
  }
  function closeOverlap() {
    setOverlap("");
  }
  return (
    <>
      <div
        className={`fixed top-0 z-[1000] h-full w-64 bg-gray-3 transition-all duration-500 ${isSidebarOpen ? "left-0" : "left-[-100%]"}`}
      >
        <header className="flex h-16 w-full items-center border-b border-gray-1 p-4">
          <button className="cursor-pointer" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <CloseIcon height="24" width="24" />
          </button>
          <span className="w-full text-center">Logo</span>
        </header>

        <ul className="flex flex-col text-base *:border-b *:border-gray-1 *:p-4 *:hover:cursor-pointer">
          {authList.map(({ title, icon, onClick, miniDishesCount }, index) => (
            <li key={index} className="flex items-center space-x-4 hover:bg-gray-2" onClick={onClick}>
              {icon}
              <span>{title}</span>
              {miniDishesCount}
            </li>
          ))}
        </ul>
      </div>

      <Overlap overlap={overlap} closeOverlap={closeOverlap} t={t}>
        <OverlapList overlap={overlap} handleChange={handleChange} handleCitySelect={handleCitySelect} />
      </Overlap>

      <div
        onClick={handleClose}
        className={`fixed inset-0 z-50 h-full w-full backdrop-blur-sm duration-300 ${isSidebarOpen ? "visible bg-bg-cover/30" : "invisible bg-opacity-0"}`}
      ></div>
    </>
  );
};

export default Index;
