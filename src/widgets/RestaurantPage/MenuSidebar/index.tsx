import { FC } from "react";

//components
import ListItems from "@/components/restaurant-page-ui/Menu/ListItems";
import BackButton from "@/components/restaurant-page-ui/Menu/BackButton";

interface Props {
  menuTitle: string;
  backTitle: string;
}

const Index: FC<Props> = ({ menuTitle, backTitle }) => {
  return (
    <aside className="w-96 2xl:w-64 relative">
      <div className="sticky right-0 top-24 ">
        <BackButton backTitle={backTitle} />
        <h3 className="mt-12 px-[14px] py-4 text-xl font-medium">{menuTitle}</h3>
        <ListItems />
      </div>
      <button className="absolute right-0 top-[40%]">hehe</button>
    </aside>
  );
};
export default Index;
