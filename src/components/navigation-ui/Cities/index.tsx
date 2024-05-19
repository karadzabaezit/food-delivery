import { FC } from "react";

import atoms from "@/app/_providers/jotai";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import { LocationIcon } from "@/icons";
import { PopoverClose } from "@radix-ui/react-popover";
import { useAtom } from "jotai";
interface Props {
  cities: string[];
  regionsTitle: string;
  regionTitle: string;
}

const Index: FC<Props> = ({ cities, regionsTitle, regionTitle }) => {
  const [selectedCity, setSelectedCity] = useAtom(atoms.selectedCity);
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex h-12 space-x-2.5 rounded-xl bg-primary px-[18px] py-3 outline-none focus:ring-2 focus:ring-text-1 xl:h-full xl:p-2.5 md:hidden"
        >
          <LocationIcon className="h-6 w-6 xl:h-5 xl:w-5" />
          <p className="font-medium xl:hidden">{selectedCity ? `${regionTitle}: ${selectedCity}` : regionsTitle}</p>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <ul>
          {cities.map((city) => (
            <li key={city}>
              <PopoverClose
                className="h-12 w-full cursor-pointer px-4 py-3 text-start hover:bg-onHover"
                role="listitem"
                onClick={() => setSelectedCity(city)}
              >
                {city}
              </PopoverClose>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
