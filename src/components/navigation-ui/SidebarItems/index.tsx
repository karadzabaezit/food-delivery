import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";

import { FC, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const Index: FC<Props> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  return (
    <button className="hidden cursor-pointer md:block" onClick={() => setIsSidebarOpen(true)}>
      {children}
    </button>
  );
};
export default Index;
