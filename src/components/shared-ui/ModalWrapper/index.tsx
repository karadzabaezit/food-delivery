import { FC, ReactElement } from "react";

interface Props {
  children: ReactElement;
}

const Index: FC<Props> = ({ children }) => {
  return <div className="absolute left-0 top-0 z-50 h-screen w-full bg-bg-cover pt-40">{children}</div>;
};
export default Index;
