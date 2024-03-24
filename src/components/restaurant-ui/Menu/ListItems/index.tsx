import { FC } from "react";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <ul className=" space-y-2.5">
      <li className="px-[14px] py-4 rounded-[14px] cursor-pointer ">hello</li>
      <li className="px-[14px] py-4 rounded-[14px] cursor-pointer">world</li>
      <li className="px-[14px] py-4 rounded-[14px] cursor-pointer bg-bg-1 font-medium">
        alo
      </li>
      <li className="px-[14px] py-4 rounded-[14px] cursor-pointer">so</li>
      <li className="px-[14px] py-4 rounded-[14px] cursor-pointer">1231231</li>
      <li className="px-[14px] py-4 rounded-[14px] cursor-pointer">egweger</li>
    </ul>
  );
};
export default Index;
