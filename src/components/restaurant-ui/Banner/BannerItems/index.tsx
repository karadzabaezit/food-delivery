import { FC } from "react";

//components
import { ClockIcon, StarIcon, InfoIcon } from "@/icons";
import InfoItem from "./InfoItem";

interface Props {}

const Index: FC<Props> = () => {
  const items = [
    {
      icon: <ClockIcon />,
      title: "60 nim",
      subtitle: "sho sho",
    },
    {
      icon: <StarIcon />,
      title: "4.8",
      subtitle: "16",
    },
    {
      icon: <InfoIcon />,
    },
  ];
  return (
    <div className="">
      <h3 className="text-5xl font-medium leading-10 mb-3 tracking-tight">
        hello world
      </h3>

      <div className="flex space-x-2.5">
        {items.map((item, index) => (
          <InfoItem key={index} item={item} />
        ))}
      </div>
    </div>
  );
};
export default Index;
