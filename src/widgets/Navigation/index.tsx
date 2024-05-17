"use client";
import { useRouter } from "@/app/_providers/i18n/navigation";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import { FC } from "react";

import useChangeLanguage from "@/hooks/useChangeLanguage";

//components
import atoms from "@/app/_providers/jotai";
import Authorization from "@/components/authorization-ui/Authorization";
import Regions from "@/components/navigation-ui/Cities";
import Language from "@/components/navigation-ui/Language";
import MiniBucket from "@/components/navigation-ui/MiniBucket";
import Profile from "@/components/navigation-ui/Profile";
import Search from "@/components/navigation-ui/Search";
import { MenuIcon } from "lucide-react";

interface Props {
  isAuth?: boolean;
}

const cities = ["Turkmenabat", "Sakar", "Seydi", "Kerki"];

const Index: FC<Props> = ({ isAuth = true }) => {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);

  const { languageTitle, handleChange } = useChangeLanguage();

  const t = useTranslations();
  return (
    <header className="fixed top-0 z-20 flex h-20 w-[100vw] items-center justify-between space-x-10 bg-bg-1 px-5 py-4 shadow-md xl:space-x-6 xl:px-4 md:space-x-2 md:px-4 md:py-2">
      <div className="flex items-center space-x-3 xl:flex-grow xl:space-x-2 ">
        <div className="hidden md:block" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          <MenuIcon height="32px" width="32px" />
        </div>

        <button className="md:hidden" type="button" onClick={() => router.push("/")}>
          <div className="text-[24px]">logo</div>
        </button>

        <Search searchTitle={t("Index.search")} searchPlaceholder={t("Index.searchPlaceholder")} />
        <Regions cities={cities} regionsTitle={t("Index.chooseCity")} regionTitle={t("Index.city")} />
      </div>
      <div className="flex items-center space-x-4 md:space-x-0">
        <Language languageTitle={languageTitle} handleChange={handleChange} />
        {isAuth ? (
          <>
            <MiniBucket t={t} />
            <Profile t={t} />
          </>
        ) : (
          <Authorization t={t} />
        )}
      </div>
    </header>
  );
};
export default Index;
