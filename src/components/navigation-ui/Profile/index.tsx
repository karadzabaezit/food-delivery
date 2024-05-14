"use client";
import { PopoverClose } from "@radix-ui/react-popover";
import { useRouter } from "next/navigation";
import { FC } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import { ProfileIcon } from "@/icons";
import { LogoutIcon } from "@/icons/LogoutIcon";

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  const router = useRouter();

  const handleToProfile = () => {
    router.push("/profile");
  };

  return (
    <Popover>
      <PopoverTrigger type="button" className="flex items-center rounded-3xl bg-gray-1 p-2">
        <ProfileIcon className="fill-bg-1" />
      </PopoverTrigger>
      <PopoverContent className="m-5 w-64">
        <p className="mb-2 border-b border-gray-1 p-3 px-4 text-xl font-bold">{t("Index.account")}</p>
        <PopoverClose onClick={handleToProfile} className="flex w-full gap-3 p-3 text-lg hover:bg-gray-2">
          <ProfileIcon />
          {t("Index.profile")}
        </PopoverClose>
        <button className="mt-1 flex w-full gap-3 p-3 text-start text-lg hover:bg-gray-2">
          <LogoutIcon /> {t("Index.logout")}
        </button>
      </PopoverContent>
    </Popover>
  );
};
export default Index;
