"use client";
import { useRouter } from "@/app/_providers/i18n/navigation";
import { useTranslations } from "next-intl";
import { FC } from "react";

import useChangeLanguage from "@/hooks/useChangeLanguage";

//components
import Authorization from "@/components/authorization-ui/Authorization";
import Regions from "@/components/navigation-ui/Cities";
import Language from "@/components/navigation-ui/Language";
import MiniBucket from "@/components/navigation-ui/MiniBucket";
import MiniBucketMobile from "@/components/navigation-ui/MiniBucketMobile";
import Profile from "@/components/navigation-ui/Profile";
import Search from "@/components/navigation-ui/Search";
import { MenuIcon } from "lucide-react";
import SidebarTrigger from "@/components/navigation-ui/SidebarItems";
import { CITIES } from "@/data";

interface Props {
  isAuth?: boolean;
}

const Index: FC<Props> = ({ isAuth = true }) => {
  const { push } = useRouter();
  const { languageTitle, handleChange } = useChangeLanguage();
  const t = useTranslations();
  return (
    <header className="fixed top-0 z-20 flex h-20 w-screen items-center justify-between space-x-10 bg-bg-1 px-5 py-4 shadow-md xl:space-x-6 xl:px-4 lg:space-x-4 md:h-16 md:space-x-2 md:px-4 md:py-2">
      <div className="flex items-center space-x-3 xl:flex-grow xl:space-x-2">
        <SidebarTrigger>
          <MenuIcon className="h-6 w-6" />
        </SidebarTrigger>
        <button className="md:hidden" type="button" onClick={() => push("/")}>
          <div className="text-2xl">logo</div>
        </button>

        <Search searchTitle={t("Index.search")} searchPlaceholder={t("Index.searchPlaceholder")} />
        <Regions cities={CITIES} regionsTitle={t("Index.chooseCity")} regionTitle={t("Index.city")} />
      </div>
      <div className="flex items-center space-x-4 md:space-x-0">
        <Language languageTitle={languageTitle} handleChange={handleChange} />
        {isAuth ? (
          <>
            <MiniBucket t={t} />
            <MiniBucketMobile t={t} />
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
