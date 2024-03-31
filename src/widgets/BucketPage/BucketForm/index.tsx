import { FC } from "react";

//components
import BucketFormComponent from "@/components/bucket-page-ui/BucketForm/Form";
import { ClockIcon } from "@/icons";

interface Props {
  form: any;
  onSubmit: any;
}

const Index: FC<Props> = ({ form, onSubmit }) => {
  return (
    <div className="">
      <h2 className="text-2xl font-bold leading-6 mb-2.5">Заполните форму</h2>
      <h3 className={`font-medium text-base leading-5 mb-2.5 text-warning ${"color-green"}`}>Доставка 3 мтм</h3>
      <BucketFormComponent form={form} onSubmit={onSubmit} />

      <div className="mt-8">
        <h4 className="text-2xl font-medium leading-7 mb-2.5">Время досадки</h4>
        <div className="flex items-center space-x-2.5 ">
          <ClockIcon width={20} height={20} />
          <p className="text-base font-medium">Время доставки: 55-65мин</p>
        </div>
      </div>
    </div>
  );
};
export default Index;
