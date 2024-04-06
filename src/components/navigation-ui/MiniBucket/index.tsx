import { FC } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import useProductItem from "@/hooks/useProductItem";

//components
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import IncreaseDecrease from "@/components/shared-ui/IncreaseDecrease";
import { BucketIcon } from "@/icons";

interface Props {
  t: any;
  price?: string;
}

const Index: FC<Props> = ({ t, price }) => {
  const { selectedItems, clearItems } = useProductItem();

  const router = useRouter();

  const handleToBucket = () => router.push("/bucket");
  return (
    <Popover>
      <PopoverTrigger asChild className="right-50">
        <button className="flex h-12 items-center space-x-1.5 rounded-[16px] bg-primary px-4 py-2.5">
          <BucketIcon />
          <p className="font-medium xl:hidden">{price ?? 2000}TMT</p>
        </button>
      </PopoverTrigger>
      <PopoverContent
        isCover={true}
        className="top-[50%] z-[51] ml-[-200px] min-w-[448px] rounded-[16px] px-6 py-8 shadow-2xl"
      >
        <div className="">
          <div className="mb-5 flex justify-between">
            <h5 className="text-2xl font-medium">{t("Index.bucket")}</h5>
            <button
              onClick={clearItems}
              type="button"
              className="font-base h-7 border-b border-[transparent] font-medium text-text-4 hover:border-text-4"
            >
              {t("Index.clear")}
            </button>
          </div>
          <div className="perfect-scrollbar h-96 space-y-6">
            {selectedItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-3">
                <div className="relative -mb-[1px] h-16 w-16 overflow-hidden rounded-xl">
                  <Image src="/images/6.jpg" fill={true} alt="hello world" objectFit="cover" />
                </div>
                <div className="flex h-full flex-1 items-center space-x-3 break-all border-b border-gray-2">
                  <div className="flex-1 ">
                    <p className="mb-1 line-clamp-2 text-sm font-medium">{item.description}</p>
                    <div>
                      <p className="text-sm font-medium text-text-2">
                        {item.price}TMT •{" "}
                        <span className="text-text-4">
                          {item.gramm}
                          {t("Index.gr")}
                        </span>
                      </p>
                    </div>
                  </div>
                  <IncreaseDecrease count="2" className="max-w-24" />
                </div>
              </div>
            ))}
            {!selectedItems.length && (
              <div className="rounded-md bg-gray-2 py-2 text-center">
                <p className="text-sm font-medium">{t("Index.noItems")}</p>
              </div>
            )}
          </div>
          <button
            onClick={handleToBucket}
            type="button"
            className="mt-6 flex w-full justify-between rounded-[14px] bg-primary px-[18px] py-2.5 text-xl hover:bg-accent "
          >
            <p className="">{t("Index.toBucket")}</p>
            <p className="font-medium">2215TMT</p>
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
