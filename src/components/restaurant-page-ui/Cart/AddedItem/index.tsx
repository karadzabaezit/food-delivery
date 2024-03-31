import { FC } from "react";
import Image from "next/image";

import IncreseDecrease from "@/components/shared-ui/IncreaseDecrease";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <div className="flex space-x-2 items-center">
      <div className="relative w-16 h-16 rounded-xl overflow-hidden">
        <Image src="/images/6.jpg" objectFit="cover" fill={true} alt="dish photo" />
      </div>

      <div className="self-start flex-1">
        <h6 className="text-sm line-clamp-2">Straus umniy #5 Lorem, ipsum. 1231231 23</h6>
        <div className="text-xs font-medium">
          200 mtm, <span className="text-text-4 font-base">650g</span>
        </div>
      </div>
      <div className="flex-1">
        <IncreseDecrease count="5" />
      </div>
    </div>
  );
};
export default Index;
