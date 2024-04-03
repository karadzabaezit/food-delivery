import { FC } from "react";

//components
import BucketFormComponent from "@/components/bucket-page-ui/BucketForm/Form";
import { ClockIcon } from "@/icons";

interface Props {
  form: any;
}

const Index: FC<Props> = ({ form }) => {
  return (
    <div className="">
      <h2 className="mb-2.5 text-2xl font-bold leading-6">Заполните форму</h2>
      <h3 className={`mb-2.5 text-base font-medium leading-5 text-warning ${"color-green"}`}>Доставка 3 мтм</h3>
      <BucketFormComponent form={form} />

      <div className="mt-8">
        <h4 className="mb-2.5 text-2xl font-medium leading-7">Время досадки</h4>
        <div className="flex items-center space-x-2.5 ">
          <ClockIcon width={20} height={20} />
          <p className="text-base font-medium">Время доставки: 55-65мин</p>
        </div>
      </div>
    </div>
  );
};
export default Index;
