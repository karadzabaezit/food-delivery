"use client";
import { FC } from "react";
import Image from "next/image";

import IncreaseDecrease from "@/components/shared-ui/IncreaseDecrease";

interface Props {
  item: any;
}

const Index: FC<Props> = ({ item }) => {
  return (
    <div className="py-2.5">
      <div className="flex items-center space-x-2 ">
        <div className="relative h-16 w-16 overflow-hidden rounded-xl">
          <Image src="/images/6.jpg" objectFit="cover" fill={true} alt="alt name" />
        </div>
        <div className="flex-1">
          <h5 className="block text-base font-medium ">{item.description}</h5>
          <p className="text-xs font-medium text-text-4">{item.gramm}</p>
        </div>

        <div className=" w-28">
          <IncreaseDecrease count="24" />
        </div>
      </div>
    </div>
  );
};
export default Index;
