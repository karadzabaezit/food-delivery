"use client";
import atoms from "@/app/_providers/jotai";
import { FC, ReactNode, useRef } from "react";

import { CloseIcon, EarthIcon, ExitIcon, LocationIcon, ProfileIcon } from "@/icons";
import { useAtom } from "jotai";
import { MessageKeys, useTranslations } from "next-intl";

interface Props {
  isAuth?: boolean;
  children?: ReactNode;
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
  let items = sidebarItems;
  const t = useTranslations();
  const ref = useRef<HTMLElement | undefined>();

  document.body.style.overflow = isSidebarOpen ? "hidden" : "auto";

  if (!isAuth) {
    items = sidebarItems.filter((item) => item.authRequire === false);
  }
  return (
    <>
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`fixed top-0 z-[1000] h-full w-[16rem] bg-gray-3 transition-all duration-500 ${isSidebarOpen ? "left-0" : "left-[-100%]"}`}
      >
        <header className="flex h-20 w-full items-center border-b border-gray-1 p-4">
          <div className="cursor-pointer" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <CloseIcon height="32px" width="32px" />
          </div>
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
        className={`fixed inset-0 z-50 h-full w-full bg-bg-cover/30 backdrop-blur-sm duration-300 ${isSidebarOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      ></div>
    </>
  );
};

export default Index;
