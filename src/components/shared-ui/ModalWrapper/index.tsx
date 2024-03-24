import { FC, ReactElement } from "react";

interface Props {
  children: ReactElement;
}

const Index: FC<Props> = ({ children }) => {
  return (
    <div className="absolute z-50 top-0 left-0 w-full h-screen bg-bg-cover pt-40">
      {children}
    </div>
  );
};
export default Index;
