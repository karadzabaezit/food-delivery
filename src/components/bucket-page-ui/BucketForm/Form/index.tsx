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
    { name: "hello1", placeholder: "BucketForm.rayon" },
    { name: "hello2", placeholder: "BucketForm.houseNumber" },
    { name: "hello3", placeholder: "BucketForm.kw" },
    { name: "hello4", placeholder: "BucketForm.entrance" },
    { name: "hello5", placeholder: "Index.phoneNumber", styles: "row-start-2 col-span-4" },
    { name: "hello6", placeholder: "BucketForm.leaveComment", styles: "row-start-3 col-span-4" },
  ];

  const handleCitySelect = () => {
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
              <CitySelect {...field} className="mb-3" handleCitySelect={handleCitySelect} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="my-3 grid grid-cols-4 grid-rows-3 gap-3">
        {inputs.map(({ name, placeholder, styles }) => (
          <FormField
            key={name}
            control={form.control}
            name={name as any}
            render={({ field }) => (
              <FormItem className={`basis-[23%] ${styles}`}>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t(placeholder)}
                    className="rounded-xl placeholder:font-[inherit] placeholder:text-sm placeholder:text-text-4"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        {showCitySelect && (
          <ModalWrapper>
            <SelectAddressModal handleClose={handleCitySelect} />
          </ModalWrapper>
        )}
      </div>
    </div>
  );
};
export default Index;
