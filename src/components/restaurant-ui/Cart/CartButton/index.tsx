import { FC } from "react";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <button
      className="flex justify-between items-center text-xl px-[18px] py-2.5 h-14 bg-primary hover:bg-primary/85 transition w-full rounded-[14px]"
      type="submit"
    >
      Right, go to shop <span className="text-xl font-medium ">1444</span>
    </button>
  );
};
export default Index;
