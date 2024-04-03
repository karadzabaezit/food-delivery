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
    <main className="min-h-[calc(100vh-336px)] w-full bg-bg-2 px-10 py-12 ">
      <Form {...form}>
        <div className="mx-auto max-w-[1140px] ">
          <form className="flex justify-between space-x-10" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex basis-[574px] flex-col justify-between space-y-8">
              <div className="rounded-[32px] bg-bg-1 p-8 shadow-sm">
                <BucketForm form={form} />
              </div>
              <div className="">
                <Orders />
              </div>
            </div>

            <div className="basis-[448px] ">
              <TotalPrice onSubmit={onSubmit} />
            </div>
          </form>
        </div>
      </Form>
    </main>
  );
}
