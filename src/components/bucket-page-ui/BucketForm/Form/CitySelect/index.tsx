import { FC } from "react";

//components
import { HomeIcon, PlusIcon } from "@/icons";
import { ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";

interface Props {
  handleCitySelect: () => void;
  className?: string;
}

const Index: FC<Props> = ({ handleCitySelect, className }) => {
  const addresses = [
    {
      id: 24,
      address: "Himik, dom 24",
    },
    {
      id: 34,
      address: "Bahar 56",
    },
    {
      id: 44,
      address: "lorem ipsum chototam dlinnoye 123 123 1231 23 123 1 23",
    },
  ];
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="z-10 relative flex rounded-xl">
          <div className="flex items-center relative space-x-2.5">
            <HomeIcon />
            <p className="font-bold text-base">Город, Сакар</p>
            <ChevronDown width={20} height={20} />
          </div>
        </button>
      </PopoverTrigger>
      <PopoverContent className="max-w-fit p-0 shadow-xl rounded-[14px] overflow-hidden">
        <div>
          <ul className="cursor-pointer">
            <li className="flex space-x-2.5 justify-between font-medium text-base px-6 py-5 hover:bg-onHover">
              <button type="button" onClick={handleCitySelect}>Добавить новый адрес</button>
              <PlusIcon />
            </li>
            {addresses.map(({ address, id }) => (
              <li key={id} className="px-6 py-5 hover:bg-onHover">
                {address}
              </li>
            ))}
          </ul>
        </div>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
