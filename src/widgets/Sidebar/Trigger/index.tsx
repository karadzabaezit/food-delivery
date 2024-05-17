import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";

import { MenuIcon } from "lucide-react";

const Index = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  return (
    <div className="hidden cursor-pointer md:block" onClick={() => setIsSidebarOpen(true)}>
      <MenuIcon height="32px" width="32px" />
    </div>
  );
};
export default Index;
