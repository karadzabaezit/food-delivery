import { MinusIcon, PlusIcon } from "@/icons";
import { FC } from "react";

interface Props {
  count: string;
  handleCount?: () => void;
}

const Index: FC<Props> = ({ count }) => {
  return (
    <div className="w-full max-w-28 flex justify-between h-8 p-1 rounded-[14px] bg-gray-2/80 flex-">
      <button type="button">
        <MinusIcon width={20} />
      </button>
      <p>{count ?? 1}</p>
      <button type="button">
        <PlusIcon width={20} />
      </button>
    </div>
  );
};
export default Index;
