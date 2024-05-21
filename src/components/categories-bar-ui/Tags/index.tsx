"use client";
import { ChevronRightIcon } from "@/icons";
import { FC, useEffect, useState } from "react";

import TagsPopover from "@/components/categories-bar-ui/Tags/TagsPopover";
interface Props {
  tags: string[];
}

const DEFAULT_MAX_ITEMS = 6;

const Index: FC<Props> = ({ tags }) => {
  const [active, setActive] = useState(tags[0]);
  const [maxItems, setMaxItems] = useState<number>(DEFAULT_MAX_ITEMS);

  useEffect(() => {
    const handleResize = () => {
      const windowWidth = window.innerWidth;
      if (windowWidth < 960 && windowWidth > 859) setMaxItems(4);
      else if (windowWidth < 860 && windowWidth > 759) setMaxItems(3);
      else if (windowWidth < 760 && windowWidth > 540) setMaxItems(2);
      else if (windowWidth < 540) setMaxItems(0);
      else setMaxItems(DEFAULT_MAX_ITEMS);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      <ul className="flex items-center space-x-1 text-base leading-[200%] tracking-wide">
        {maxItems !== 0 &&
          tags.slice(0, maxItems).map((tag) => (
            <li
              key={tag}
              onClick={() => setActive(tag)}
              className={`h-12 cursor-pointer rounded-xl px-[18px] leading-[48px] transition duration-100 hover:bg-gray-1 2xl:h-10 2xl:px-3 2xl:text-sm 2xl:leading-10 md:h-9 md:leading-[36px] ${active === tag && "bg-gray-3 hover:bg-gray-3"}`}
            >
              {tag}
            </li>
          ))}

        <li className="ml-2 flex cursor-pointer items-center space-x-2.5 rounded-xl px-[18px] py-2 text-base leading-[200%] hover:bg-gray-1  2xl:h-10 2xl:px-3 2xl:py-1 2xl:text-sm 2xl:leading-8">
          <TagsPopover active={active} setActive={setActive} tags={tags.slice(maxItems)} />
        </li>
      </ul>
    </>
  );
};
export default Index;
