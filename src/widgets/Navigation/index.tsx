import { FC } from "react";

import Search from "@/components/navigation/Search";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <header className="flex gap-10 items-center justify-between w-full h-20 px-5 py-4">
      <div className="flex gap-3">
        <div>logo</div>
        <Search />
        <div>search</div>
        <div>choose region</div>
      </div>
      <div className="flex gap-4">
        <div>language</div>
        <div>profile</div>
      </div>
    </header>
  );
};
export default Index;
