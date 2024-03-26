"use client";
import { FC } from "react";

import { ProfileIcon } from "@/icons";

interface Props {
  isAuth?: boolean
}

const Index: FC<Props> = ({ isAuth = false }) => {
  return (
    <div className="box-content">
      {isAuth ? (
        <button type="button" className="flex items-center p-2 rounded-3xl bg-gray-1">
          <ProfileIcon className="fill-bg-1" />
        </button>
      ) : (
        <button className="px-4 font-medium text-text-2 rounded-xl bg-gray-1 h-10">
          Войти
        </button>
      )}
    </div>
  );
};
export default Index;
