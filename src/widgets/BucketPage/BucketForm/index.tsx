import { FC } from "react";

//components
import BucketFormComponent from "@/components/bucket-page-ui/BucketForm/Form";
import { ClockIcon } from "@/icons";

interface Props {
  form: any;
  isDelivery: boolean;
  t: any;
}

const Index: FC<Props> = ({ form, isDelivery, t }) => {
  return (
    <div className="">
      <h2 className="mb-2.5 text-2xl font-bold leading-6 md:text-xl sm:text-lg">{t("BucketForm.fillForm")}</h2>
      <h3 className={`mb-2.5 text-base font-medium leading-5 text-warning sm:text-sm ${"color-green"}`}>
        {t("Index.delivery")} 3 TMT
      </h3>
      <BucketFormComponent form={form} t={t} />

      <div className="mt-8">
        <h4 className="mb-2.5 text-2xl font-medium leading-7 md:text-xl sm:text-lg">{t("BucketForm.deliveryTime")}</h4>
        {isDelivery ? (
          <div className="flex items-center space-x-2.5 ">
            <ClockIcon width={20} height={20} />
            <p className="text-base font-medium sm:text-sm">
              {t("BucketForm.deliveryTime")}: 55-65 {t("Index.min")}
            </p>
          </div>
        ) : (
          <p>hehe</p>
        )}
      </div>
    </div>
  );
};
export default Index;
