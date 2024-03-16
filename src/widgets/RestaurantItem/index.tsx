import { FC } from "react";
import Image from "next/image";

import { StarIcon, UsdIcon } from "@/icons";

interface Props {
  item: any;
  handleRoute: (id: string) => any;
}

const Index: FC<Props> = ({ item, handleRoute }) => {
  return (
    <div className="inline-block px-4 pb-5">
      <figure className="relative mb-2 min-h-52 min-w-72 cursor-pointer overflow-hidden rounded-[14px]">
        <Image
          onClick={() => handleRoute(item.id)}
          quality={75}
          className="object-cover"
          fill={true}
          src={item.imgSrc}
          alt="image"
        />
      </figure>
      <div>
        <h5 className="mb-0.5 line-clamp-2 text-2xl font-medium">
          {item.title}
        </h5>

        <div className="flex items-center space-x-1.5">
          <StarIcon width={18} height={18} className="fill-success" />
          <p className="text-sm">{item.rank}</p>
          <div className="flex">
            <UsdIcon width={12} height={12} />
            <UsdIcon width={12} height={12} />
            <UsdIcon width={12} height={12} className="fill-text-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Index;
