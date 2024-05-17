"use client";
import atoms from "@/app/_providers/jotai";
import { CloseIcon } from "@/icons";
import { useAtom } from "jotai";
import { useEffect, useRef } from "react";

const Index = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(atoms.isSidebarOpen);

  const ref = useRef<HTMLElement | undefined>();

  useEffect(
    function () {
      function handleClick(e: any) {
        if (ref.current && !ref.current.contains(e.target)) setIsSidebarOpen(false);
      }

      document.addEventListener("click", handleClick, true);

      return () => document.removeEventListener("click", handleClick, true);
    },
    [setIsSidebarOpen],
  );
  document.body.style.overflow = isSidebarOpen ? "hidden" : "auto";

  return (
    <>
      <div
        className={`absolute inset-0 z-50 h-full w-full bg-bg-cover/30 backdrop-blur-sm duration-300 ${isSidebarOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      ></div>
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
    </>
  );
};

export default Index;
