import { FC } from "react";

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  const tabs = ["Index.delivery", "Index.selfCare"];
  return (
    <div className="space-x mx-2.5 mb-4 flex rounded-xl bg-gray-2 px-4 py-2 text-text-4 ">
      {tabs.map((tab, idx) => (
        <button key={tab} className={`h-10 w-full rounded-xl text-center ${idx === 0 && "bg-bg-1 text-text-1"}`}>
          {t(tab)}
        </button>
      ))}
    </div>
  );
};
export default Index;
