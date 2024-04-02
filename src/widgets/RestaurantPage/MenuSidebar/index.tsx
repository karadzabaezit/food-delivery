import { FC } from "react";

//components
import ListItems from "@/components/restaurant-page-ui/Menu/ListItems";
import BackButton from "@/components/restaurant-page-ui/Menu/BackButton";

interface Props {
  menuTitle: string
  backTitle: string
}

const Index: FC<Props> = ({ menuTitle, backTitle }) => {
  return (
    <aside className=" right-32 top-48 min-h-[calc(100vh)] w-96 ">
      <div className="sticky top-24 right-0 ">
        <BackButton backTitle={backTitle} />
        <h3 className="px-[14px] py-4 mt-12 text-xl font-medium">{menuTitle}</h3>
        <ListItems />
      </div>
    </aside>
  );
};
export default Index;
