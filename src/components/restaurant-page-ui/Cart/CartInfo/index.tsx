import { FC } from "react";

//components
import DeliveryItem from "./DeliveryItem";
import SelfCarriageItem from "./SelfCarriageItem";
import { InfoIcon } from "@/icons";

interface Props {
  isDelivery: boolean;
}

const Index: FC<Props> = ({ isDelivery }) => {
  return (
    <div className="mb-2.5 flex items-center gap-2.5 bg-bg-1">
      {isDelivery ? <DeliveryItem /> : <SelfCarriageItem />}
      <InfoIcon className="h-6 w-6 cursor-text fill-text-4" width={24} height={24} />
    </div>
  );
};
export default Index;
