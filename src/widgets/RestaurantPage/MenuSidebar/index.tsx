import { FC } from "react";

//components
import ListItems from "@/components/restaurant-page-ui/Menu/ListItems";
import BackButton from "@/components/restaurant-page-ui/Menu/BackButton";

interface Props { }

const Index: FC<Props> = () => {
  return (
    <aside className=" right-32 top-48 min-h-[calc(100vh)] w-96 ">
      <div className="sticky top-24 right-0 ">
        <BackButton />
        <h3 className="px-[14px] py-4 mt-12 text-xl font-medium">Meju</h3>

        <ListItems />
      </div>
    </aside>
  );
};
export default Index;
