import { LocationIcon } from "@/icons";
import { FC } from "react";

import styles from "./styles.module.scss";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <button
      className={`group relative flex h-12 gap-2.5 rounded-xl bg-primary px-[18px] py-3 outline-none  ${styles.btn}`}
    >
      <LocationIcon />
      <p>Выберите ваш город</p>

      <div
        className={`invisible absolute left-0 top-12 w-72 bg-bg-1 py-2 opacity-0 shadow-lg transition-all group-focus:visible group-focus:opacity-100 `}
      >
        <ul className="flex flex-col ">
          <li className="h-9 px-4 py-2 hover:bg-onHover">hehe</li>
          <li className="h-9 px-4 py-2 hover:bg-onHover">hehe</li>
          <li className="h-9 px-4 py-2 hover:bg-onHover">hehe</li>
          <li className="h-9 px-4 py-2 hover:bg-onHover">hehe</li>
        </ul>
      </div>
    </button>
  );
};
export default Index;
