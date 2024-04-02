import { FC } from "react";

import { BackIcon } from "@/icons";

interface Props {
  backTitle: string
}

const Index: FC<Props> = ({ backTitle }) => {
  return (
    <button
      type="button"
      className="w-full flex items-center px-[14px] py-4 rounded-xl bg-bg-1 transition hover:bg-opacity-70"
    >
      <BackIcon />
      <p className="ml-2 text-base font-medium">{backTitle}</p>
    </button>
  );
};
export default Index;
