"use client";
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import { FC, useState } from "react";

import useChangeLanguage from "@/hooks/useChangeLanguage";

import { CloseIcon, EarthIcon, ExitIcon, LocationIcon, ProfileIcon } from "@/icons";
import Overlap from "@/widgets/Sidebar/Overlap";
import { useRouter } from "next/navigation";

interface Props {
  isAuth?: boolean;
}
const cities = ["Turkmenabat", "Sakar", "Seydi", "Kerki"];
const languages = [
  { title: "Русский", value: "ru" },
  { title: "Turkmen", value: "tk" },
];

const Index: FC<Props> = ({ isAuth = true }) => {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  const [selectedCity, setSelectedCity] = useAtom(atoms.selectedCity);
  const [overlap, setOverlap] = useState("");

  const { languageTitle, handleChange } = useChangeLanguage();

  const t = useTranslations();

  const handleClose = () => {
    setIsSidebarOpen(false);
    setOverlap("");
  };
  const handleToProfile = () => {
    router.push("/profile");
    setIsSidebarOpen(false);
  };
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
          <li className="flex items-center space-x-4 hover:bg-gray-2" onClick={handleToProfile}>
            <ProfileIcon className="h-5 w-5" />
            <span>{t("Index.profile")}</span>
          </li>
          <li className="flex items-center space-x-4 hover:bg-gray-2" onClick={() => setOverlap("cities")}>
            <LocationIcon className="h-5 w-5" />
            <span>{selectedCity ? `${t("Index.city")}: ${selectedCity}` : t("Index.chooseCity")}</span>
          </li>
          <li className="flex items-center space-x-4 hover:bg-gray-2" onClick={() => setOverlap("languages")}>
            <EarthIcon className="h-5 w-5" />
            <span>
              {t("Index.language")}: {languageTitle}
            </span>
          </li>
          <li className="flex items-center space-x-4 hover:bg-gray-2">
            <ExitIcon className="h-5 w-5" />
            <span>{t("Index.logout")}</span>
          </li>
        </ul>
      </div>
      <Overlap overlap={overlap} setOverlap={setOverlap} t={t}>
        {overlap === "languages"
          ? languages.map(({ title, value }) => (
              <li
                key={value}
                className="flex items-center space-x-4 hover:bg-gray-2"
                onClick={() => handleChange(value as "tk" | "ru")}
              >
                {title}
              </li>
            ))
          : cities.map((item) => (
              <li
                key={item}
                className="flex items-center space-x-4 hover:bg-gray-2"
                onClick={() => {
                  setSelectedCity(item);
                  setOverlap("");
                }}
              >
                {item}
              </li>
            ))}
      </Overlap>

      <div
        onClick={handleClose}
        className={`fixed inset-0 z-50 h-full w-full backdrop-blur-sm duration-300 ${isSidebarOpen ? "visible bg-bg-cover/30" : "invisible bg-opacity-0"}`}
      ></div>
    </>
  );
};

export default Index;
