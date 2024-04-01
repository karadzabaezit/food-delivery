import { FC } from "react";

//components
import DeliveryItem from "./DeliveryItem";
import SelfCarriageItem from "./SelfCarriageItem";
import { InfoIcon } from "@/icons";

interface Props {
  isDelivery?: boolean;
}

const Index: FC<Props> = ({ isDelivery = true }) => {
  return (
    <div className="bg-bg-1 flex items-center gap-2.5 mb-2.5">
      {!isDelivery ? <DeliveryItem /> : <SelfCarriageItem />}
      <InfoIcon className="fill-text-4 cursor-text" width={24} height={24} />
    </div>
  );
};
export default Index;
