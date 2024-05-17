"use client";
import { FC } from "react";

//components
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import { CheckIcon, EarthIcon } from "@/icons";

interface Props {
  languageTitle: string;
  handleChange: (locale: "ru" | "tk") => void;
}

const languages = [
  { title: "Русский", value: "ru" },
  { title: "Turkmen", value: "tk" },
];

const Index: FC<Props> = ({ languageTitle, handleChange }) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex min-w-14 cursor-pointer flex-col items-center space-y-1 rounded-md text-sm text-text-2 md:hidden">
          <EarthIcon width={20} height={20} />
          <p>{languageTitle}</p>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-full px-6 shadow-xl">
        <ul className="rounded-[18px]">
          {languages.map(({ title, value }) => (
            <li
              key={title}
              onClick={() => handleChange(value as "tk" | "ru")}
              className="flex cursor-pointer  space-x-3 border-b border-gray-1 py-4 text-base last:border-none hover:text-text-3"
            >
              <p>{title}</p>
              {/* fix */}
              {value === title && <CheckIcon width={20} height={20} />}
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
