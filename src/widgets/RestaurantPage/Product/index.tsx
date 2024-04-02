import { FC } from "react";
import Image from "next/image";

import { PlusIcon } from "@/icons";

interface Props {
  item: any
  addItem: (item: any) => void
  addTitle: string
}

const Index: FC<Props> = ({ item, addItem, addTitle }) => {
  const handleAdd = () => {
    addItem(item)
  }
  return (
    <div className="max-w-56 p-3 rounded-[14px] bg-bg-1">
      <div className="w-full h-44 relative mb-2.5 rounded-[14px] overflow-hidden">
        <Image className="" objectFit="cover" src="/images/6.jpg" fill={true} alt="dish picture" />
      </div>

      <div className="font-medium mb-2.5">
        <h4 className="text-2xl">{item.price}TMT</h4>
        <p className="text-base line-clamp-2">
          {item.description}
        </p>
      </div>

      <div className="text-text-4 text-base leading-5 mb-1">{item.gramm}gr</div>
      <button onClick={handleAdd} className="w-full flex justify-center space-x-2 bg-gray-2 p-3 rounded-[14px]">
        <PlusIcon />
        <p className="inline">{addTitle}</p>
      </button>
    </div>
  );
};
export default Index;
