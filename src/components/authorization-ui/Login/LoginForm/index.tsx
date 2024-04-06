import { FC } from "react";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/shared-ui/Form/form";

import Input from "@/components/shared-ui/Input";

import { useLoginScheme } from "@/hooks/formSchemes";

interface Props {
  t: any;
  classes?: string;
}

const Index: FC<Props> = ({ t, classes }) => {
  const { form, onSubmit } = useLoginScheme();

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`space-y-3 text-start ${classes}`}>
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="name" {...field} className="h-12 w-full px-[14px]" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="password" {...field} className="h-12 w-full px-[14px]" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <button type="submit" className="h-12 w-full rounded-md bg-primary text-xl font-medium hover:bg-accent">
          {t("Login.login")}
        </button>
      </form>
    </Form>
  );
};

export default Index;
