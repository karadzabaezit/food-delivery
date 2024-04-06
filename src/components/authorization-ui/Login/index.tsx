import { FC, Suspense } from "react";
import dynamic from "next/dynamic";

//components
import { Dialog, DialogContent, DialogTrigger } from "@/components/shared-ui/Dialog";
const LoginForm = dynamic(() => import("./LoginForm"));

interface Props {
  t: any;
}

const Index: FC<Props> = ({ t }) => {
  return (
    <Dialog>
      <DialogTrigger asChild className="h-10 rounded-xl bg-gray-1 px-4 font-medium text-text-2">
        <button type="button">{t("Login.login")}</button>
      </DialogTrigger>

      <DialogContent className="gap-0 p-0 text-center">
        <h2 className="mb-[6px] mt-8 text-3xl font-bold">{t("Login.login")}</h2>
        <p className="mb-[18px] text-text-3">{t("Login.loginViaEmail")}</p>

        <Suspense fallback={"Loading..."}>
          <LoginForm classes="px-6" t={t} />
        </Suspense>

        <p className="leading54 px-6 py-2.5 text-text-3">
          {t("Login.rules")}
          {/* Продолжая вы соглашаетесь с нашими пока что не существующими{" "}
          <span className="font-medium text-text-2">условиями</span> */}
        </p>

        <div className="border-t border-text-4 pb-3 pt-4 font-medium">
          <p>
            <span className="text-text-3">{t("Login.noAccount")} </span>
            <span className="cursor-pointer py-0.5 transition hover:border-b " tabIndex={0}>
              {t("Login.register")}
            </span>
          </p>
          <p className="mt-1">{t("Login.resetPassword")}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
export default Index;
