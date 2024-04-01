import { InfoIcon, MotocycleIcon } from "@/icons";
import { FC } from "react";

interface Props {
  deliveryPrice?: string;
  isDeliveryFree?: string;
}

const Index: FC<Props> = ({ deliveryPrice = 20, isDeliveryFree }) => {
  return (
    <div className="bg-bg-1 flex items-center gap-2.5  flex-grow">
      <div className="p-3 bg-bg-2 rounded-[14px] w-12 h-12">
        <MotocycleIcon width={24} height={24} />
      </div>
      <p className={`text-sm font-medium leading-3 ${isDeliveryFree && "text-success"}`}>
        Доставка {deliveryPrice ?? isDeliveryFree ?? 0} манат
      </p>
    </div>
  );
};
export default Index;
