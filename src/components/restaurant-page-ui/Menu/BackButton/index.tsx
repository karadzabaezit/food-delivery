import { FC } from "react";

import { BackIcon } from "@/icons";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <button
      type="button"
      className="w-full flex items-center px-[14px] py-4 rounded-xl bg-bg-1 transition hover:bg-opacity-70"
    >
      <BackIcon />
      <p className="ml-2 text-base font-medium">Назад</p>
    </button>
  );
};
export default Index;
