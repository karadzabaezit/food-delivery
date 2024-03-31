import { FC, Suspense } from "react";
import dynamic from "next/dynamic";

//components
import { Dialog, DialogContent, DialogTrigger } from "@/components/shared-ui/Dialog";
const LoginForm = dynamic(() => import("./LoginForm"));

interface Props {}

const Index: FC<Props> = () => {
  return (
    <Dialog>
      <DialogTrigger asChild className="px-4 font-medium text-text-2 rounded-xl bg-gray-1 h-10">
        <button type="button">Войти</button>
      </DialogTrigger>

      <DialogContent className="text-center p-0 gap-0">
        <h2 className="text-3xl font-bold mb-[6px] mt-8">Войти</h2>
        <p className="text-text-3 mb-[18px]">Войдите используя ваш email</p>

        <Suspense fallback={"Loading..."}>
          <LoginForm classes="px-6" />
        </Suspense>

        <p className="px-6 py-2.5 text-text-3 leading54">
          Продолжая вы соглашаетесь с нашими пока что не существующими{" "}
          <span className="text-text-2 font-medium">условиями</span>
        </p>

        <div className="pt-4 pb-3 border-t border-text-4 font-medium">
          <p>
            <span className="text-text-3">Нету аккаунта? </span>
            <span className="cursor-pointer py-0.5 transition hover:border-b " tabIndex={0}>
              Регистрация
            </span>
          </p>
          <p className="mt-1">Восстановить пароль</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
export default Index;
