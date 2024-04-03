import { FC } from "react";

interface Props {}

const Index: FC<Props> = () => {
  return (
    <ul className=" space-y-2.5">
      <li className="cursor-pointer rounded-[14px] px-[14px] py-4 ">hello</li>
      <li className="cursor-pointer rounded-[14px] px-[14px] py-4">world</li>
      <li className="cursor-pointer rounded-[14px] bg-bg-1 px-[14px] py-4 font-medium">alo</li>
      <li className="cursor-pointer rounded-[14px] px-[14px] py-4">so</li>
      <li className="cursor-pointer rounded-[14px] px-[14px] py-4">1231231</li>
      <li className="cursor-pointer rounded-[14px] px-[14px] py-4">egweger</li>
    </ul>
  );
};
export default Index;
