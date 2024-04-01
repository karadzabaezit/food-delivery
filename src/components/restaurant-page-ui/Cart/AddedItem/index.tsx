import { FC } from "react";
import Image from "next/image";

import IncreseDecrease from "@/components/shared-ui/IncreaseDecrease";

interface Props {
  item: any
}

const Index: FC<Props> = ({ item }) => {
  return (
    <div className="flex space-x-2 items-center">
      <div className="relative w-16 h-16 rounded-xl overflow-hidden">
        <Image src="/images/6.jpg" objectFit="cover" fill={true} alt="dish photo" />
      </div>

      <div className="self-start flex-1">
        <h6 className="text-sm line-clamp-2">{item?.description}</h6>
        <div className="text-xs font-medium">
          {item?.price} mtm, <span className="text-text-4 font-base">{item?.gramm}</span>
        </div>
      </div>
      <div className="flex-1">
        <IncreseDecrease count={item.count} />
      </div>
    </div>
  );
};
export default Index;
