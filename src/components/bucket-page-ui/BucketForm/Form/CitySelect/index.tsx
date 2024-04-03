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
        <button className="relative z-10 flex rounded-xl">
          <div className="relative flex items-center space-x-2.5">
            <HomeIcon />
            <p className="text-base font-bold">Город, Сакар</p>
            <ChevronDown width={20} height={20} />
          </div>
        </button>
      </PopoverTrigger>
      <PopoverContent className="max-w-fit overflow-hidden rounded-[14px] p-0 shadow-xl">
        <div>
          <ul className="cursor-pointer">
            <li className="flex justify-between space-x-2.5 px-6 py-5 text-base font-medium hover:bg-onHover">
              <button type="button" onClick={handleCitySelect}>
                Добавить новый адрес
              </button>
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
