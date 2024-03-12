import { FC } from "react";

import { LocationIcon } from "@/icons";

interface Props {}

const Index: FC<Props> = () => {
  const cities = ["Turkmenabat", "Sakar", "Seydi", "Kerki"];
  return (
    <button className="group relative flex h-12 gap-2.5 rounded-xl bg-primary px-[18px] py-3 outline-none ">
      <LocationIcon />
      <p className="font-medium">Выберите ваш город</p>

      <div
        className={`invisible absolute left-0 top-12 w-72 rounded-md bg-bg-1 py-2 opacity-0 shadow-lg transition-all group-focus:visible group-focus:opacity-100`}
      >
        <ul className="text-start">
          {cities.map((city) => (
            <li key={city} className="h-9 px-4 py-2 hover:bg-onHover">
              {city}
            </li>
          ))}
        </ul>
      </div>
    </button>
  );
};
export default Index;
