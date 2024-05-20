"use client";
//next+react
import { useTranslations } from "next-intl";
import { FC } from "react";
//widgets
import Overlap from "@/widgets/Sidebar/Overlap";
import OverlapList from "@/widgets/Sidebar/Overlap/OverlapList";
//components
import { CloseIcon } from "@/icons";
import useSidebar from "@/hooks/useSidebar";

const Index = () => {
  const {
    isSidebarOpen,
    setIsSidebarOpen,
    overlap,
    overlapList,
    sidebarList,
    handleCitySelect,
    handleChange,
    handleClose,
    closeOverlap,
  } = useSidebar();

  const t = useTranslations();

  return (
    <>
      <div
        className={`fixed top-0 z-[1000] h-full w-64 bg-gray-3 transition-all duration-500 ${isSidebarOpen ? "left-0" : "left-[-100%]"}`}
      >
        <header className="flex h-16 w-full items-center border-b border-gray-1 p-4">
          <button className="cursor-pointer" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <CloseIcon className="h-6 w-6" />
          </button>
          <span className="w-full text-center">Logo</span>
        </header>

        <ul className="flex flex-col text-base *:border-b *:border-gray-1 *:p-4 *:hover:cursor-pointer">
          {sidebarList.map(({ title, icon, onClick, miniDishesCount }, index) => (
            <li key={index} className="flex items-center space-x-4 hover:bg-gray-2" onClick={onClick}>
              {icon}
              <span>{title}</span>
              {miniDishesCount}
            </li>
          ))}
        </ul>
      </div>

      <Overlap overlap={overlap} closeOverlap={closeOverlap} t={t}>
        <OverlapList overlapList={overlapList} handleCitySelect={handleCitySelect} handleChange={handleChange} />
      </Overlap>

      <div
        onClick={handleClose}
        className={`fixed inset-0 z-50 h-full w-full backdrop-blur-sm duration-300 ${isSidebarOpen ? "visible bg-bg-cover/30" : "invisible bg-opacity-0"}`}
      ></div>
    </>
  );
};

export default Index;
