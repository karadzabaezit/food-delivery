import { InfoIcon, MotocycleIcon } from "@/icons";
import { FC } from "react";

interface Props {
  deliveryPrice?: string;
  isDeliveryFree?: string;
}

const Index: FC<Props> = ({ deliveryPrice = 20, isDeliveryFree }) => {
  return (
    <div className="flex flex-grow items-center gap-2.5  bg-bg-1">
      <div className="h-12 w-12 rounded-[14px] bg-bg-2 p-3">
        <MotocycleIcon width={24} height={24} />
      </div>
      <p className={`text-sm font-medium leading-3 ${isDeliveryFree && "text-success"}`}>
        Доставка {deliveryPrice ?? isDeliveryFree ?? 0} манат
      </p>
    </div>
  );
};
export default Index;
