"use client";

//widgets
import BucketForm from "@/widgets/BucketPage/BucketForm";
import TotalPrice from "@/widgets/BucketPage/TotalPrice";
import Orders from "@/widgets/BucketPage/Orders";

import { Form } from "@/components/shared-ui/Form/form";

import { useBucketFormScheme } from "@/hooks/formSchemes";

export default function Bucket() {
  const { form, onSubmit } = useBucketFormScheme();

  return (
    <main className="w-full px-20 py-12 bg-bg-2">
      <Form {...form}>
        <div className="max-w-[1140px] mx-auto ">
          <form className="flex justify-between space-x-10" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex flex-col justify-between basis-[574px] space-y-8">
              <div className="p-8 rounded-[32px] bg-bg-1 shadow-sm">
                <BucketForm form={form} onSubmit={onSubmit} />
              </div>
              <div className="basis-96 bg-text-2">
                <Orders />
              </div>
            </div>

            <div className="basis-96">
              <TotalPrice onSubmit={onSubmit} />
            </div>
          </form>
        </div>
      </Form>
    </main>
  );
}
