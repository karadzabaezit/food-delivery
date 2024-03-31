import { FC } from "react";

interface Props {
  onSubmit: any;
}

const Index: FC<Props> = ({}) => {
  return (
    <div className="w-full bg-bg-1 rounded-[32px] p-8 ">
      <h5 className="text-xl leading-6 pb-2.5 mb-2.5 border-b border-gray-1 font-medium">Итого</h5>
      <ul className="space-y-3 mb-3">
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
          <span className="leading-4 rounded-[14px] bg-onHover border border-primary px-2.5 py-1">340тмт</span>
        </li>
      </ul>

      <button
        type="submit"
        className="font-medium w-full text-center h-12 leading-[48px] px-3 rounded-[14px] bg-primary hover:bg-accent"
      >
        Подтвердтиь и заказать
      </button>
    </div>
  );
};
export default Index;
