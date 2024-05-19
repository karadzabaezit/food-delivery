import { FC, ReactNode } from "react";

import { BackIcon } from "@/icons";

interface Props {
  overlap: string;
  closeOverlap: (str: string) => void;
  t: any;
  children: ReactNode;
}

const Index: FC<Props> = ({ overlap, closeOverlap, t, children }) => {
  return (
    <div
      className={`fixed top-0 z-[1010] h-full w-64 bg-gray-3 transition-all duration-500 ${overlap ? "left-0" : "left-[-100%]"}`}
    >
      <header className="flex h-16 w-full items-center border-b border-gray-1 p-4">
        <button className="cursor-pointer" onClick={() => closeOverlap("")}>
          <BackIcon height="24" width="24" />
        </button>
        <span className="w-full text-center">
          {overlap === "language" ? t("Index.language") : t("Index.chooseCity")}
        </span>
      </header>
      {children}
    </div>
  );
};

export default Index;
