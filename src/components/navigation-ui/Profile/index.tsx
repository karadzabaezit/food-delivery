"use client";
import { FC } from "react";

import { ProfileIcon } from "@/icons";

interface Props {}

const Index: FC<Props> = ({}) => {
  return (
    <div className="box-content h-7 rounded-full bg-gray-1 p-2 ">
      <ProfileIcon className="fill-bg-1" />
    </div>
  );
};
export default Index;
