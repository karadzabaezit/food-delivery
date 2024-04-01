"use client";
import { FC } from "react";
import Image from "next/image";

import IncreaseDecrease from '@/components/shared-ui/IncreaseDecrease'

interface Props {
}

const Index: FC<Props> = () => {

  return (
    <div className="py-2.5">
      <div className="space-x-2 flex items-center ">
        <div className="relative w-16 h-16 rounded-xl overflow-hidden">
          <Image src="/images/6.jpg" objectFit="cover" fill={true} alt="alt name" />
        </div>
        <div className="flex-1">
          <h5 className="block text-base font-medium ">Straus #6 umniy</h5>
          <p className="text-xs font-medium text-text-4">500gr</p>
        </div>

        <div className=" w-28">
          <IncreaseDecrease count="24" />
        </div>
      </div>
    </div>
  );
};
export default Index;
