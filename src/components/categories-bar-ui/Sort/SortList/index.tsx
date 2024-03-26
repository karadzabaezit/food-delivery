"use client";
import { FC } from "react";

import { RadioGroup, RadioGroupItem } from "@/components/shared-ui/RadioGroup";

interface Props {
  sortList: string[];
}

const Index: FC<Props> = ({ sortList }) => {
  return (
    <div className="invisible opacity-0 absolute right-0 top-12  transition-all group-focus:visible focus-within:visible focus-within:opacity-100 group-focus:opacity-100">
      <div className="h-fit w-[340px] rounded-[14px] bg-bg-1 shadow-md">
        <div className="px-5 pt-[30px]">
          <h4 className="mb-2.5 text-xl font-bold tracking-wide">Какие показать сначала?</h4>
          <RadioGroup defaultValue="012" className="ml-2">
            {sortList.map((sort, idx) => (
              <label htmlFor={`${'r' + idx}`} key={sort} className="flex items-center space-x-[18px] py-3 cursor-pointer">
                <RadioGroupItem value={idx + '12'} id={`${'r' + idx}`} />
                <p >{sort}</p>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="border-t border-gray-2 p-5 mt-2">
          <button type="button" className="h-12 w-full rounded-[14px] bg-primary text-center">
            Показать
          </button>
        </div>
      </div>
    </div>
  );
};
export default Index;
