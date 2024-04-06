"use client";
import { FC, useState } from "react";

//components
import { CheckIcon, ChevronRightIcon } from "@/icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  const [active, setActive] = useState(0);

  // const deliveryTimes = ["Index.now", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
  const deliveryTimes = ["Index.now"];
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="z-10 flex space-x-1 rounded-xl px-[18px] py-3 2xl:px-3 2xl:py-2 xl:px-2 xl:py-1">
          <h6 className="font-medium 2xl:text-sm 2xl:leading-8">{t("Index.delivery")}:</h6>
          <p className="flex w-24 items-center justify-center space-x-1 2xl:text-sm 2xl:leading-8">
            <span>{t(deliveryTimes[active])}</span>
            <ChevronRightIcon className="h-6 w-6 rotate-90 xl:h-5 xl:w-5" />
          </p>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-full overflow-hidden rounded-[14px] p-0 shadow-xl">
        <div className="h-96 w-96 bg-bg-1 py-6 pl-6 shadow-md">
          <ul className="perfect-scrollbar flex h-full w-full flex-col space-y-3 text-start">
            {deliveryTimes.map((time, idx) => (
              <li
                onClick={() => setActive(idx)}
                key={time}
                className={`mr-4 flex items-center justify-between rounded-[14px] px-3 py-[14px] transition-all duration-150 hover:bg-onHover ${active === idx && "bg-accent font-medium hover:bg-accent"}`}
              >
                <p>{t(time)}</p>
                {active === idx && <CheckIcon />}
              </li>
            ))}
          </ul>
        </div>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
