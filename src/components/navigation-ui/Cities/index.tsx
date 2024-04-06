import { FC } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import { LocationIcon } from "@/icons";
interface Props {
  cities: string[];
  regionsTitle: string;
}

const Index: FC<Props> = ({ cities, regionsTitle }) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex h-12 space-x-2.5 rounded-xl bg-primary px-[18px] py-3 outline-none focus:ring-2 focus:ring-text-1 xl:h-full xl:p-2.5"
        >
          <LocationIcon className="h-6 w-6 xl:h-5 xl:w-5" />
          <p className="font-medium xl:hidden">{regionsTitle}</p>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <ul className="text-start">
          {cities.map((city) => (
            <li key={city} className="h-12 cursor-pointer px-4 py-3 hover:bg-onHover">
              {city}
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
