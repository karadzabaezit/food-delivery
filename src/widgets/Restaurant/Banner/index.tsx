import Image from "next/image";
import { FC } from "react";

import BannerItems from "@/components/restaurant-ui/Banner/BannerItems";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <div className="max-w-full relative h-80 rounded-2xl overflow-hidden ">
      <Image
        className="absolute z-0"
        src="/images/6.jpg"
        fill={true}
        objectFit="cover"
        alt="hello world"
      />

      <div className="absolute bottom-10 left-9">
        <BannerItems />
      </div>
    </div>
  );
};
export default Index;
