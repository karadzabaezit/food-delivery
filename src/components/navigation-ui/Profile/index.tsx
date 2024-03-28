"use client";
import { FC } from "react";

import { ProfileIcon } from "@/icons";

import Login from '@/components/authorization-ui/Login'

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
          <Login />
      )}
    </div>
  );
};
export default Index;
