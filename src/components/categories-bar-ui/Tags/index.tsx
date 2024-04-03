"use client";
import { ChevronRightIcon } from "@/icons";
import { FC, useState } from "react";

interface Props {
  tags: string[];
}

const Index: FC<Props> = ({ tags }) => {
  const [active, setActive] = useState(0);
  return (
    <ul className="flex items-center space-x-1 text-base leading-[200%] tracking-wide">
      {tags.map((tag, idx) => (
        <li
          key={tag}
          onClick={() => setActive(idx)}
          className={`h-12 cursor-pointer rounded-xl px-[18px] py-2  transition duration-100 hover:bg-gray-1 xl:h-10 xl:px-3 xl:py-1 xl:text-sm xl:leading-8 ${active === idx && "bg-gray-3 hover:bg-gray-3"}`}
        >
          {tag}
        </li>
      ))}

      <li className="ml-2 flex cursor-pointer items-center space-x-2.5 rounded-xl px-[18px] py-2 text-base leading-[200%] hover:bg-gray-1  xl:h-10 xl:px-3 xl:py-1 xl:text-sm xl:leading-8">
        <p>Еще</p>
        <ChevronRightIcon className="rotate-90" />
      </li>
    </ul>
  );
};
export default Index;
