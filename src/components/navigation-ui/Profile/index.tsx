"use client";
import { FC } from "react";

import { ProfileIcon } from "@/icons";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <div className="box-content">
      <button type="button" className="flex items-center rounded-3xl bg-gray-1 p-2">
        <ProfileIcon className="fill-bg-1" />
      </button>
    </div>
  );
};
export default Index;
