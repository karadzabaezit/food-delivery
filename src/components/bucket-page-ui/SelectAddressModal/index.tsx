"use client";
import { SearchIcon } from "@/icons";
import { FC } from "react";

interface Props {
  handleClose: () => void;
}

const Index: FC<Props> = ({ handleClose }) => {

  return (
    <div className="bg-bg-1 w-[90%] max-w-[940px] mx-auto rounded-[14px] p-4 py-6">
      <h3 className="text-2xl leading-6 font-medium mb-[14px]">Укажите адрес доставки</h3>
      <p className="text-base font-medium text-text-2 mb-9">Чтобы курьер смог найти вас</p>

      <form className="mb-6">
        <div className="flex space-x-2">
          <div className="flex bg-gray-2 rounded-2xl px-4  items-center w-full">
            <SearchIcon />
            <input type="text" className="py-2 pl-2.5 bg-[transparent] w-full placeholder:text-text-3 placeholder:font-medium " placeholder="Введите улицу и дом" />
          </div>
          <button type="button" className="bg-primary h-12 py-3 w-40 rounded-[18px]" onClick={handleClose}>OK</button>
        </div>
      </form>

      <div className="flex text-2xl bg-gray-2 w-full items-center justify-center min-h-96">
        map area
      </div>
    </div>
  );
};
export default Index;
