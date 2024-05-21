import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import { ChevronRightIcon } from "@/icons";
import { PopoverClose } from "@radix-ui/react-popover";
import { Dispatch, FC, SetStateAction } from "react";
interface Props {
  tags: string[];
  active: string;
  setActive: Dispatch<SetStateAction<string>>;
}

const Index: FC<Props> = ({ tags, active, setActive }) => {
  return (
    <Popover>
      <PopoverTrigger className="flex items-center space-x-2 font-medium md:text-sm">
        <p>Категории</p>
        <ChevronRightIcon className="xl-5 h-6 w-6 rotate-90 xl:w-5" />
      </PopoverTrigger>
      <PopoverContent className="ml-4 w-48 rounded-xl border border-gray-2 p-3 shadow-xl">
        <ul>
          {tags.map((tag) => (
            <li key={tag} onClick={() => setActive(tag)}>
              <PopoverClose
                className={`h-12 w-full cursor-pointer rounded-xl px-[18px] text-start leading-[48px] transition duration-100 hover:bg-gray-1 2xl:h-10 2xl:px-3 2xl:text-sm 2xl:leading-10 md:h-9 md:leading-[36px] ${active === tag && "bg-gray-2 hover:bg-gray-1"}`}
              >
                {tag}
              </PopoverClose>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default Index;
