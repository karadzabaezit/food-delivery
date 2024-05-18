import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";

import { MenuIcon } from "lucide-react";

const Index = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  return (
    <button className="hidden cursor-pointer md:block" onClick={() => setIsSidebarOpen(true)}>
      <MenuIcon height="32px" width="32px" />
    </button>
  );
};
export default Index;
