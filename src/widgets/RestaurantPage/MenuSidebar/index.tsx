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
    <aside className=" right-32 top-48 min-h-[calc(100vh)] w-96 2xl:w-64">
      <div className="sticky right-0 top-24 ">
        <BackButton backTitle={backTitle} />
        <h3 className="mt-12 px-[14px] py-4 text-xl font-medium">{menuTitle}</h3>
        <ListItems />
      </div>
    </aside>
  );
};
export default Index;
