"use client";
import { FC } from "react";
import { useRouter } from "next/navigation";

interface Props {}

const Index: FC<Props> = () => {
  const router = useRouter();

  return (
    <button
      className="flex h-14 w-full items-center justify-between rounded-[14px] bg-primary px-[18px] py-2.5 text-xl transition hover:bg-primary/85"
      type="button"
      onClick={() => router.push("/bucket")}
    >
      Go to shop <span className="text-xl font-medium ">1444</span>
    </button>
  );
};
export default Index;
