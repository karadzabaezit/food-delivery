"use client";
import { FC } from "react";
import Image from "next/image";

import IncreaseDecrease from "@/components/shared-ui/IncreaseDecrease";

interface Props {
  item: any;
  increase: () => void;
  decrease: () => void;
}

const Index: FC<Props> = ({ item, decrease, increase }) => {
  return (
    <div className="py-2.5">
      <div className="flex items-center space-x-2 ">
        <div className="relative h-16 w-16 overflow-hidden rounded-xl">
          <Image src="/images/6.jpg" objectFit="cover" fill={true} alt="alt name" />
        </div>
        <div className="flex-1">
          <h5 className="line-clamp-2 block text-base font-medium">{item.description}</h5>
          <p className="text-sm font-medium text-text-4">{item.gramm}gr</p>
        </div>

        <div className="flex items-center space-x-4">
          <IncreaseDecrease
            count={item.count}
            increase={increase}
            decrease={decrease}
            className="w-20 space-x-3 xl:w-36"
          />
          <p className="text-base font-medium">{item.price}TMT</p>
        </div>
      </div>
    </div>
  );
};
export default Index;
