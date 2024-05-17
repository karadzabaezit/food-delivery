"use client";
import atoms from "@/app/_providers/jotai";
import { CloseIcon } from "@/icons";
import { useAtom } from "jotai";
import { MenuIcon } from "lucide-react";
import { useRef } from "react";

const Index = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  const ref = useRef<HTMLElement | undefined>();

  document.body.style.overflow = isSidebarOpen ? "hidden" : "auto";

  return (
    <>
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`absolute top-0 z-[1000] h-full w-[20rem] bg-gray-3 transition-all duration-500 ${isSidebarOpen ? "left-0" : "left-[-100%]"}`}
      >
        <header className="flex h-20 w-full items-center border-b border-gray-1 p-4">
          <div className="" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <CloseIcon height="32px" width="32px" />
          </div>
          <span className="w-full text-center">Logo</span>
        </header>
      </div>
      <div
        onClick={() => setIsSidebarOpen(false)}
        className={`absolute inset-0 z-50 h-full w-full bg-bg-cover/30 backdrop-blur-sm duration-300 ${isSidebarOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      ></div>
    </>
  );
};

export const SidebarTrigger = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);
  return (
    <div className="hidden md:block" onClick={() => setIsSidebarOpen(true)}>
      <MenuIcon height="32px" width="32px" />
    </div>
  );
};

export default Index;
