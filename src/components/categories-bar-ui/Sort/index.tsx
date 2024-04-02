import { FC } from "react";

//components
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import { RadioGroup, RadioGroupItem } from "@/components/shared-ui/RadioGroup";
import { SortIcon } from "@/icons";

interface Props {
  t: any
}

const Index: FC<Props> = ({ t }) => {
  const sortList = ["MainPage.trustOne", "MainPage.ratingOne", "MainPage.fastOne", "MainPage.budgetOne", "MainPage.expensiveOne"];
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex space-x-1">
          <SortIcon />
          <h6 className="font-normal">{t('MainPage.sortBy')}</h6>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 shadow-xl rounded-[14px] overflow-hidden">
        <div className="h-fit w-[340px] rounded-[14px] bg-bg-1 shadow-md">
          <div className="px-5 pt-[30px]">
            <h4 className="mb-2.5 text-xl font-bold tracking-wide">Какие показать сначала?</h4>
            <RadioGroup defaultValue="012" className="ml-2">
              {sortList.map((sortBy, idx) => (
                <label htmlFor={`${"r" + idx}`} key={sortBy} className="flex items-center space-x-[18px] py-3 cursor-pointer">
                  <RadioGroupItem value={idx + "12"} id={`${"r" + idx}`} />
                  <p>{t(sortBy)}</p>
                </label>
              ))}
            </RadioGroup>
          </div>

          <div className="border-t border-gray-2 p-5 mt-2">
            <button type="button" className="h-12 w-full rounded-[14px] bg-primary text-center">
              {t("Index.show")}
            </button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
