//jotai
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";
//next+react
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";

import useChangeLanguage from "@/hooks/useChangeLanguage";
//components
import { BucketIcon, EarthIcon, ExitIcon, LocationIcon, ProfileIcon } from "@/icons";
import MiniDishesCount from "@/components/navigation-ui/TotalDishesCount";

const cities = [{ title: "Turkmenabat" }, { title: "Sakar" }, { title: "Seydi" }, { title: "Kerki" }];
const languages = [
  { title: "Русский", value: "ru" },
  { title: "Turkmen", value: "tk" },
];

const useSidebar = (isAuth = true) => {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  const [selectedCity, setSelectedCity] = useAtom(atoms.selectedCity);
  const [overlap, setOverlap] = useState("");

  const { languageTitle, handleChange } = useChangeLanguage();

  const t = useTranslations();

  const list = [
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
  const sidebarList = (() => (!isAuth ? list.filter((item) => item.authRequired === false) : list))();
  const overlapList = overlap === "language" ? languages : cities;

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

  return {
    isSidebarOpen,
    setIsSidebarOpen,
    overlap,
    sidebarList,
    overlapList,
    handleCitySelect,
    handleChange,
    handleClose,
    closeOverlap,
  };
};

export default useSidebar;
