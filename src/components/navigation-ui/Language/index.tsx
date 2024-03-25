"use client";
import { FC, useState } from "react";

import { CheckIcon, EarthIcon } from "@/icons";

interface Props {}

const languages = ["Русский", "Turkmen"];

const Index: FC<Props> = ({}) => {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

  return (
    <button className="group relative flex min-w-14 cursor-pointer flex-col items-center space-y-1 rounded-md text-xs text-text-2 ">
      <EarthIcon width={20} height={20} />
      <p>{selectedLanguage}</p>

      <div className="invisible absolute top-10 rounded-[18px] bg-bg-1 px-6 opacity-0 shadow-xl transition duration-150 group-focus:visible group-focus:opacity-100 ">
        <ul>
          {languages.map((lang) => (
            <li
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className="flex space-x-3 border-b border-gray-1 py-4 text-base hover:text-text-3"
            >
              <p>{lang}</p>
              {selectedLanguage === lang && (
                <CheckIcon width={20} height={20} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </button>
  );
};
export default Index;
