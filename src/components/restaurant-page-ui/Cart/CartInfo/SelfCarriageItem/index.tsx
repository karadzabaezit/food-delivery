import { WalkIcon } from "@/icons";
import { FC } from "react";

interface Props {
  text?: string;
}

const Index: FC<Props> = ({ text }) => {
  return (
    <div className="flex flex-grow items-center gap-2.5 bg-bg-1">
      <div className="h-12 w-12 rounded-[14px] bg-bg-2 p-3">
        <WalkIcon />
      </div>

      <p className={`text-sm font-medium`}>Samowywoz ~45minut.Bahar, TurkmenTagam</p>
    </div>
  );
};
export default Index;
