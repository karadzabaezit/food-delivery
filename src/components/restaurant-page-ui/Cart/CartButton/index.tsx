"use client";
import { useRouter } from "next/navigation";
import { FC } from "react";

interface Props {}

const Index: FC<Props> = () => {
  const router = useRouter();

  return (
    <button
      className="flex justify-between items-center text-xl px-[18px] py-2.5 h-14 bg-primary hover:bg-primary/85 transition w-full rounded-[14px]"
      type="button"
      onClick={() => router.push("/bucket")}
    >
      Go to shop <span className="text-xl font-medium ">1444</span>
    </button>
  );
};
export default Index;
