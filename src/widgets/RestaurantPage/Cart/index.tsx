import { FC } from "react";
import { useTranslations } from "next-intl";

//components
import CartTabs from "@/components/restaurant-page-ui/Cart/CartTabs";
import AddedItem from "@/components/restaurant-page-ui/Cart/AddedItem";
import CartInfo from "@/components/restaurant-page-ui/Cart/CartInfo";
import CartButton from "@/components/restaurant-page-ui/Cart/CartButton";
3;

import useProductItem from "@/hooks/useProductItem";

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  const { selectedItems, increaseItem, decreaseItem, clearItems } = useProductItem();

  return (
    <div className="h-[calc(100vh-140px)] overflow-hidden rounded-[16px] bg-bg-1">
      <div className="flex h-16 items-center justify-between px-4 py-2">
        <h5 className="text-xl font-medium">Restaurant #22</h5>
        <button className="text-base text-text-4 hover:text-text-3" onClick={clearItems}>
          {t("Index.clear")}
        </button>
      </div>

      <CartTabs t={t} />

      <ul className="perfect-scrollbar h-[calc(100vh-430px)] space-y-4 p-4 pt-0">
        {selectedItems.map((item, index) => (
          <AddedItem
            key={index}
            item={item}
            increaseItem={() => increaseItem(item)}
            decreaseItem={() => decreaseItem(item)}
          />
        ))}
      </ul>

      <div className="mx-4 mb-6 border-t border-text-4 pt-4">
        <CartInfo />
        <CartButton submitTitle={t("Index.toBucket")} />
      </div>
    </div>
  );
};
export default Index;
