import { FC } from "react";

import useProductItem from "@/hooks/useProductItem";

import SelectedItem from "@/components/bucket-page-ui/Orders/SelectedItem";

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  const { selectedItems, increaseItem, decreaseItem, clearItems } = useProductItem();

  return (
    <div className="perfect-scrollbar relative max-h-[500px] overflow-hidden rounded-[32px] bg-bg-1 p-8">
      <h3 className="mb-2.5 text-xl font-medium">{t("BucketPage.orders")}</h3>
      {/* <div className="mb-5 flex justify-between">
        <div className="flex space-x-2.5">
          <MealIcon />
          <h4>{t("BucketPage.tools")}</h4>
        </div>
        <IncreaseDecrease count="23" />
      </div> */}
      {selectedItems.map((item) => (
        <SelectedItem key={item.id} item={item} increase={() => increaseItem(item)} decrease={() => decreaseItem(item)} />
      ))}
    </div>
  );
};
export default Index;
