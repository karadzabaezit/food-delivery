import { MinusIcon, PlusIcon } from "@/icons";
import { FC } from "react";

interface Props {
  count: string;
  className?: string;
  increase?: () => void;
  decrease?: () => void;
}

const Index: FC<Props> = ({ count, decrease, increase, className }) => {
  return (
    <div className={`flex- flex h-8 w-full max-w-28 justify-between rounded-[14px] bg-gray-2/80 p-1 ${className}`}>
      <button type="button" onClick={decrease}>
        <MinusIcon width={20} />
      </button>
      <p>{count ?? 1}</p>
      <button type="button" onClick={increase}>
        <PlusIcon width={20} />
      </button>
    </div>
  );
};
export default Index;
