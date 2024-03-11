import { FC } from "react";

import { BottomLineIcon } from "@/icons";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <div className="">
      <label>
        <BottomLineIcon />
        <input type="text" placeholder="Поиск фавфафывцуй" />
      </label>
      <button>Поиск</button>
    </div>
  );
};
export default Index;
