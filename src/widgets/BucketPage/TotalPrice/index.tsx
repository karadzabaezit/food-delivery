import { FC } from "react";

interface Props {
  onSubmit: any;
}

const Index: FC<Props> = ({}) => {
  return (
    <div className="w-full rounded-[32px] bg-bg-1 p-8 ">
      <h5 className="mb-2.5 border-b border-gray-1 pb-2.5 text-xl font-medium leading-6">Итого</h5>
      <ul className="mb-3 space-y-3">
        <li className="flex justify-between">
          Стоимость товаров:
          <span>320тмт</span>
        </li>
        <li className="flex justify-between">
          Доставка:
          <span>20тмт</span>
        </li>

        <li className="flex justify-between py-2.5 font-medium">
          Общая стоимость:
          <span className="rounded-[14px] border border-primary bg-onHover px-2.5 py-1 leading-4">340тмт</span>
        </li>
      </ul>

      <button
        type="submit"
        className="h-12 w-full rounded-[14px] bg-primary px-3 text-center font-medium leading-[48px] hover:bg-accent"
      >
        Подтвердтиь и заказать
      </button>
    </div>
  );
};
export default Index;
