"use client";
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";
import { MessageKeys, useTranslations } from "next-intl";
import { FC, ReactNode } from "react";

import { CloseIcon, EarthIcon, ExitIcon, LocationIcon, ProfileIcon } from "@/icons";

interface Props {
  isAuth?: boolean;
}

const sidebarItems = [
  { title: "Index.profile", icon: <ProfileIcon className="h-7 w-7" />, authRequire: true },
  { title: "Index.chooseCity", icon: <LocationIcon className="h-7 w-7" />, authRequire: false },
  { title: "Index.logout", icon: <ExitIcon className="h-7 w-7" />, authRequire: true },
  { title: "Index.language", icon: <EarthIcon className="h-7 w-7" />, authRequire: false },
];
const languages = [
  { title: "Русский", value: "ru" },
  { title: "Turkmen", value: "tk" },
];

const Index: FC<Props> = ({ isAuth = true }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  const t = useTranslations();

  const items: { title: string; icon: ReactNode }[] = (() =>
    !isAuth ? sidebarItems.filter((item) => item.authRequire === false) : sidebarItems)();

  return (
    <>
      <div
        className={`fixed top-0 z-[1000] h-full w-[16rem] bg-gray-3 transition-all duration-500 ${isSidebarOpen ? "left-0" : "left-[-100%]"}`}
      >
        <header className="flex h-20 w-full items-center border-b border-gray-1 p-4">
          <button className="cursor-pointer" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <CloseIcon height="32px" width="32px" />
          </button>
          <span className="w-full text-center">Logo</span>
        </header>

        <ul className="flex flex-col text-[1.2rem] *:border-b *:border-gray-1 *:p-4 *:hover:cursor-pointer">
          {items.map((item) => (
            <li key={item.title} className="flex items-center space-x-4 hover:bg-gray-2">
              {item.icon}
              <span>{t(item.title as MessageKeys<IntlMessages, "Index.profile">)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div
        onClick={() => setIsSidebarOpen(false)}
        className={`fixed inset-0 z-50 h-full w-full backdrop-blur-sm duration-300 ${isSidebarOpen ? "visible bg-bg-cover/30" : "invisible bg-opacity-0"}`}
      ></div>
    </>
  );
};

export default Index;
