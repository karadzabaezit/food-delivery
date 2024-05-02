import { FC, Fragment } from "react";

import useProductItem from "@/hooks/useProductItem";

import SelectedItem from "@/components/bucket-page-ui/Orders/SelectedItem";
import EmptyBucket from "@/components/shared-ui/EmptyBucket";
import { useRouter } from "next/navigation";

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  const { selectedItems, increaseItem, decreaseItem, clearItems } = useProductItem();

  const { push } = useRouter();

  return (
    <div className="perfect-scrollbar relative max-h-[500px] overflow-hidden rounded-[32px] bg-bg-1 p-8">
      <h3 className="mb-2.5 text-xl font-medium">{t("BucketPage.orders")}</h3>

      {selectedItems.map((item) => (
        <SelectedItem
          key={item.id}
          item={item}
          increase={() => increaseItem(item)}
          decrease={() => decreaseItem(item)}
        />
      ))}
      {!selectedItems.length && (
        <div className="text-center">
          <EmptyBucket title={t("Index.noItems")} classes="!bg-[transparent] font-normal !text-base" />
          <button
            onClick={() => push("/")}
            type="button"
            className=" rounded-lg bg-accent px-8 py-2 text-xs font-medium"
          >
            {t("BucketPage.menuReturn")}
          </button>
        </div>
      )}
    </div>
  );
};
export default Index;
