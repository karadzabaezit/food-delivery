import { FC } from "react";

interface Props {
  t: any
}

const Index: FC<Props> = ({ t }) => {
  const tabs = ["Index.delivery", "Index.selfCare"];
  return (
    <div className="bg-gray-2 flex px-4 py-2 rounded-xl space-x mx-2.5 text-text-4 mb-4 ">
      {tabs.map((tab, idx) => (
        <button key={tab} className={`w-full h-10 text-center rounded-xl ${idx === 0 && "bg-bg-1 text-text-1"}`}>
          {t(tab)}
        </button>
      ))}
    </div>
  );
};
export default Index;
