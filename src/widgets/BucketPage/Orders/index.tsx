import { FC } from "react";

//jotai
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";

//components
import { MealIcon } from "@/icons";
import IncreaseDecrease from "@/components/shared-ui/IncreaseDecrease";
import SelectedItem from "@/components/bucket-page-ui/Orders/SelectedItem";

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  const [selectedItems, setSelectedItems] = useAtom(atoms.selectedItems);

  return (
    <div className="perfect-scrollbar relative max-h-[500px] overflow-hidden rounded-[32px] bg-bg-1 p-8">
      <h3 className="mb-2.5 text-xl font-medium">{t("BucketPage.orders")}</h3>
      <div className="mb-5 flex justify-between">
        <div className="flex space-x-2.5">
          <MealIcon />
          <h4>{t("BucketPage.tools")}</h4>
        </div>
        <IncreaseDecrease count="43" />
      </div>
      {selectedItems.map((item, index) => (
        <SelectedItem key={index} item={item} />
      ))}
    </div>
  );
};
export default Index;
