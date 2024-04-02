import { FC } from "react";
import { useTranslations } from "next-intl";

//jotai
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";

//components
import CartTabs from "@/components/restaurant-page-ui/Cart/CartTabs";
import AddedItem from "@/components/restaurant-page-ui/Cart/AddedItem";
import CartInfo from "@/components/restaurant-page-ui/Cart/CartInfo";
import CartButton from "@/components/restaurant-page-ui/Cart/CartButton";

interface Props {
  clearTitle: string
}

const Index: FC<Props> = ({ clearTitle }) => {

  const t = useTranslations()

  const [selectedItems, setSelectedItems] = useAtom(atoms.selectedItems);

  return (
    <div className="bg-bg-1 h-[calc(100vh-140px)] rounded-[16px] overflow-hidden">
      <div className="flex justify-between items-center px-4 py-2 h-16">
        <h5 className="text-xl font-medium">hello world</h5>
        <button className="text-text-4 text-base hover:text-text-3">{clearTitle}</button>
      </div>

      <CartTabs t={t} />

      <ul className="perfect-scrollbar p-4 pt-0 space-y-4 h-[calc(100vh-430px)]">
        {selectedItems.map((item, index) => (
          <AddedItem key={index} item={item} />
        ))}
      </ul>

      <div className="mx-4 mb-6 pt-4 border-t border-text-4">
        <CartInfo />
        <CartButton />
      </div>
    </div>
  );
};
export default Index;
