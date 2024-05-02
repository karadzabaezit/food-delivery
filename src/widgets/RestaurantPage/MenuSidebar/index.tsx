import { FC } from "react";
import { useRouter } from "next/navigation";

//components
import ListItems from "@/components/restaurant-page-ui/Menu/ListItems";
import BackButton from "@/components/restaurant-page-ui/Menu/BackButton";

interface Props {
  menuTitle: string;
  backTitle: string;
}

const Index: FC<Props> = ({ menuTitle, backTitle }) => {
  const { push } = useRouter();

  return (
    <aside className="relative w-96 2xl:w-64">
      <div className="sticky right-0 top-24 ">
        <BackButton backTitle={backTitle} onClick={() => push("/")} />
        <h3 className="mt-12 px-[14px] py-4 text-xl font-medium">{menuTitle}</h3>
        <ListItems />
      </div>
      <button className="absolute right-0 top-[40%] leading-[0%]">
        <span className="before_test before:h-4 before:w-1 before:bg-primary before:content-['|']"></span>
      </button>
    </aside>
  );
};
export default Index;
