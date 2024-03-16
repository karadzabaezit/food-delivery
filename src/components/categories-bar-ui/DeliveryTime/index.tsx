"use client";

import { FC, useState } from "react";

import { CheckIcon, ChevronRightIcon } from "@/icons";

interface Props {}

const Index: FC<Props> = () => {
  const [active, setActive] = useState(0);

  const deliveryTimes = [
    "Сейчас",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
  ];
  return (
    <button className="group relative z-10 flex rounded-xl px-[18px] py-3">
      <h6 className="font-medium">Доставка:</h6>
      <p className="flex w-24 justify-center space-x-1">
        <span>{deliveryTimes[active]}</span>
        <ChevronRightIcon className="rotate-90" />
      </p>

      <div className="invisible absolute left-[0] top-12 translate-x-[-25%] opacity-0 transition-all group-focus:visible group-focus:opacity-100">
        <div className="h-96 w-96 rounded-[14px] bg-bg-1 py-6 pl-6 shadow-md">
          <ul className="perfect-scrollbar flex h-full w-full flex-col space-y-3 text-start">
            {deliveryTimes.map((time, idx) => (
              <li
                onClick={() => setActive(idx)}
                key={time}
                className={`mr-4 flex items-center justify-between rounded-[14px] px-3 py-[14px] transition-all duration-150 hover:bg-onHover ${active === idx && "bg-accent font-medium hover:bg-accent"}`}
              >
                <p>{time}</p>
                {active === idx && <CheckIcon />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </button>
  );
};
export default Index;
