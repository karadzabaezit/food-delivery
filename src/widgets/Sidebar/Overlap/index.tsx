import { Dispatch, FC, ReactNode, SetStateAction } from "react";

import { BackIcon } from "@/icons";

interface Props {
  overlap: string;
  setOverlap: Dispatch<SetStateAction<string>>;
  t: any;
  children: ReactNode;
}

const Index: FC<Props> = ({ overlap, setOverlap, t, children }) => {
  return (
    <div
      className={`fixed top-0 z-[1010] h-full w-64 bg-gray-3 transition-all duration-500 ${overlap ? "left-0" : "left-[-100%]"}`}
    >
      <header className="flex h-16 w-full items-center border-b border-gray-1 p-4">
        <button className="cursor-pointer" onClick={() => setOverlap("")}>
          <BackIcon height="24" width="24" />
        </button>
        <span className="w-full text-center">
          {overlap === "languages" ? t("Index.language") : t("Index.chooseCity")}
        </span>
      </header>
      <ul className="flex flex-col text-base *:border-b *:border-gray-1 *:p-4 *:hover:cursor-pointer">{children}</ul>
    </div>
  );
};

export default Index;
