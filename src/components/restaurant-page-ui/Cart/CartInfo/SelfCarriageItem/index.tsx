import { WalkIcon } from "@/icons";
import { FC } from "react";

interface Props {
  text?: string;
}

const Index: FC<Props> = ({ text }) => {
  return (
    <div className="bg-bg-1 flex items-center gap-2.5 flex-grow">
      <div className="p-3 bg-bg-2 rounded-[14px] w-12 h-12">
        <WalkIcon />
      </div>

      <p className={`text-sm font-medium`}>Samowywoz ~45minut.Bahar, TurkmenTagam</p>
    </div>
  );
};
export default Index;
