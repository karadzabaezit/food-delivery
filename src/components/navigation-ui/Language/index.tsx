"use client";
import { FC, useState } from "react";
import { useRouter } from "next/navigation";

//components
import { CheckIcon, EarthIcon } from "@/icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";

//atoms
import atoms from "@/app/_providers/jotai";
import { useAtomValue } from "jotai";

interface Props {}

const languages = ["Русский", "Turkmen"];

const Index: FC<Props> = ({}) => {
  const router = useRouter();

  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const isSidebarOpen = useAtomValue(atoms.isSidebarOpen);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex min-w-14 cursor-pointer flex-col items-center space-y-1 rounded-md text-sm text-text-2 ">
          <EarthIcon width={20} height={20} />
          <p>{selectedLanguage}</p>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-full px-6 shadow-xl">
        <ul className="rounded-[18px]">
          {languages.map((lang) => (
            <li
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className="flex space-x-3  border-b border-gray-1 last:border-none py-4 text-base hover:text-text-3 cursor-pointer"
            >
              <p>{lang}</p>
              {selectedLanguage === lang && <CheckIcon width={20} height={20} />}
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
