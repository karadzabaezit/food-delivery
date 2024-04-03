"use client";
import { SearchIcon } from "@/icons";
import { FC } from "react";

interface Props {
  handleClose: () => void;
}

const Index: FC<Props> = ({ handleClose }) => {
  return (
    <div className="mx-auto w-[90%] max-w-[940px] rounded-[14px] bg-bg-1 p-4 py-6">
      <h3 className="mb-[14px] text-2xl font-medium leading-6">Укажите адрес доставки</h3>
      <p className="mb-9 text-base font-medium text-text-2">Чтобы курьер смог найти вас</p>

      <form className="mb-6">
        <div className="flex space-x-2">
          <div className="flex w-full items-center rounded-2xl  bg-gray-2 px-4">
            <SearchIcon />
            <input
              type="text"
              className="w-full bg-[transparent] py-2 pl-2.5 placeholder:font-medium placeholder:text-text-3 "
              placeholder="Введите улицу и дом"
            />
          </div>
          <button type="button" className="h-12 w-40 rounded-[18px] bg-primary py-3" onClick={handleClose}>
            OK
          </button>
        </div>
      </form>

      <div className="flex min-h-96 w-full items-center justify-center bg-gray-2 text-2xl">map area</div>
    </div>
  );
};
export default Index;
