import { FC } from "react";

interface Props {
  item: {
    icon: any;
    title?: string;
    subtitle?: string;
  };
}

const Index: FC<Props> = ({ item }) => {
  return (
    <div className="flex items-center space-x-2.5 bg-bg-1/70 py-2 pr-3 pl-3 rounded-[14px]">
      {item.icon}

      {item.title && (
        <div className="text-text-1 h-10">
          <div className="text-xl font-medium h-6">{item.title}</div>
          <div className="text-sm font-normal h-5">{item.subtitle}</div>
        </div>
      )}
    </div>
  );
};
export default Index;
