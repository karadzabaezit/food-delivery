import { FC } from "react";

interface Props {
  tag: string;
}

const Index: FC<Props> = ({ tag }) => {
  return (
    <li
      key={tag}
      className="h-12 cursor-pointer rounded-xl px-[18px] py-2 text-base leading-[200%] tracking-wide transition-all duration-100 hover:bg-gray-1 active:bg-onHover"
    >
      {tag}
    </li>
  );
};
export default Index;
