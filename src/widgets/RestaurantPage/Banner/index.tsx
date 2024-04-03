import Image from "next/image";
import { FC } from "react";

import BannerItems from "@/components/restaurant-page-ui/BannerItems";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <div className="relative h-80 max-w-full overflow-hidden rounded-2xl ">
      <Image className="absolute z-0" src="/images/6.jpg" fill={true} objectFit="cover" alt="hello world" />

      <div className="absolute bottom-10 left-9">
        <BannerItems />
      </div>
    </div>
  );
};
export default Index;
