import { FC } from "react";

//components
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import { RadioGroup, RadioGroupItem } from "@/components/shared-ui/RadioGroup";
import { SortIcon } from "@/icons";

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  const sortList = [
    "MainPage.trustOne",
    "MainPage.ratingOne",
    "MainPage.fastOne",
    "MainPage.budgetOne",
    "MainPage.expensiveOne",
  ];
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex space-x-1 rounded-xl px-[18px] py-3 2xl:px-3 2xl:py-2 xl:px-2 xl:py-1">
          <SortIcon className="xl:hidden" />
          <h6 className="font-normal 2xl:text-sm 2xl:leading-6">{t("MainPage.sortBy")}</h6>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-full overflow-hidden rounded-[14px] p-0 shadow-xl">
        <div className="h-fit w-[340px] rounded-[14px] bg-bg-1 shadow-md">
          <div className="px-5 pt-[30px]">
            <h4 className="mb-2.5 text-xl font-bold tracking-wide">{t("MainPage.whichShow")}</h4>
            <RadioGroup defaultValue="012" className="ml-2">
              {sortList.map((sortBy, idx) => (
                <label
                  htmlFor={`${"r" + idx}`}
                  key={sortBy}
                  className="flex cursor-pointer items-center space-x-[18px] py-3"
                >
                  <RadioGroupItem value={idx + "12"} id={`${"r" + idx}`} />
                  <p>{t(sortBy)}</p>
                </label>
              ))}
            </RadioGroup>
          </div>

          <div className="mt-2 border-t border-gray-2 p-5">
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
