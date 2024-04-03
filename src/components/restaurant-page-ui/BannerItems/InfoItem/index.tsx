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
    <div className="flex items-center space-x-2.5 rounded-[14px] bg-bg-1/70 py-2 pl-3 pr-3">
      {item.icon}

      {item.title && (
        <div className="h-10 text-text-1">
          <div className="h-6 text-xl font-medium">{item.title}</div>
          <div className="h-5 text-sm font-normal">{item.subtitle}</div>
        </div>
      )}
    </div>
  );
};
export default Index;
