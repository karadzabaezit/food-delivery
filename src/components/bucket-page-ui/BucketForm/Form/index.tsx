"use client";
import { FC } from "react";

//components
import { FormControl, FormField, FormItem, FormMessage } from "@/components/shared-ui/Form/form";
import { Input } from "@/components/shared-ui/Input";
import CitySelect from "./CitySelect";

interface Props {
  form: any;
  onSubmit: any;
}

const Index: FC<Props> = ({ form, onSubmit }) => {
  const inputs = [
    { name: "hello1", placeholder: "Район" },
    { name: "hello2", placeholder: "Номер дома" },
    { name: "hello3", placeholder: "кв/офис" },
    { name: "hello4", placeholder: "Подъезд" },
    { name: "hello5", placeholder: "Номер телефона", styles: "row-start-2 col-span-4" },
    { name: "hello6", placeholder: "Комментарий курьеру (название улицы, и т.д.)", styles: "row-start-3 col-span-4" },
  ];

  return (
    <div>
      <FormField
        control={form.control}
        name="city"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <CitySelect {...field} className="mb-3" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="grid grid-cols-4 grid-rows-3 gap-3 my-3">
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
                    placeholder={placeholder}
                    className="rounded-xl placeholder:text-sm placeholder:font-[inherit] placeholder:text-text-4"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
      </div>
    </div>
  );
};
export default Index;
