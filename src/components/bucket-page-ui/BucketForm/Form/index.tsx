"use client";
import { FC, useState } from "react";

//components
import { FormControl, FormField, FormItem, FormMessage } from "@/components/shared-ui/Form/form";
import ModalWrapper from "@/components/shared-ui/ModalWrapper";
import SelectAddressModal from "@/components/bucket-page-ui/SelectAddressModal";
import Input from "@/components/shared-ui/Input";
import CitySelect from "./CitySelect";

interface Props {
  form: any;
  t: any;
}

const Index: FC<Props> = ({ form, t }) => {
  const [showCitySelect, setShowCitySelect] = useState(false);

  const inputs = [
    { name: "district", placeholder: "BucketForm.district", styles: "sm:row-start-1 sm:col-span-2", type: "text" },
    {
      name: "house_number",
      placeholder: "BucketForm.houseNumber",
      styles: "sm:row-start-1 sm:col-span-2",
      type: "number",
    },
    { name: "apartment", placeholder: "BucketForm.kw", styles: "sm:row-start-2 sm:col-span-2", type: "number" },
    { name: "entrance", placeholder: "BucketForm.entrance", styles: "sm:row-start-2 sm:col-span-2", type: "number" },
    {
      name: "phone_number",
      placeholder: "Index.phoneNumber",
      styles: "row-start-2 sm:row-start-3 col-span-4",
      type: "tel",
    },
    {
      name: "comment",
      placeholder: "BucketForm.leaveComment",
      styles: "row-start-3 sm:row-start-4 col-span-4",
      type: "text",
    },
  ];

  const handleCitySelect = (newAddress: string) => {
    setShowCitySelect(!showCitySelect);
  };

  return (
    <div>
      <FormField
        control={form.control}
        name="city"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <CitySelect
                {...field}
                className="mb-3"
                handleCitySelect={() => setShowCitySelect(!showCitySelect)}
                t={t}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="my-3 grid grid-cols-4 grid-rows-3 gap-3 md:grid-rows-4">
        {inputs.map(({ name, placeholder, styles, type }) => (
          <FormField
            key={name}
            control={form.control}
            name={name as any}
            render={({ field }) => (
              <FormItem className={`basis-[23%] ${styles}`}>
                <FormControl>
                  <Input
                    {...field}
                    type={type}
                    placeholder={t(placeholder)}
                    className="rounded-xl placeholder:font-[inherit] placeholder:text-sm placeholder:text-text-4 sm:rounded-[10px]"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        {showCitySelect && (
          <ModalWrapper>
            <SelectAddressModal handleCitySelect={handleCitySelect} />
          </ModalWrapper>
        )}
      </div>
    </div>
  );
};
export default Index;
