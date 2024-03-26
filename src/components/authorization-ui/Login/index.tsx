import { FC } from 'react';

//components
import { Dialog, DialogContent, DialogTrigger } from "@/components/shared-ui/Dialog"
import { LoginForm } from './LoginForm';

interface Props { };

const Index: FC<Props> = () => {
  return (
    <Dialog >
      <DialogTrigger asChild className='px-4 font-medium text-text-2 rounded-xl bg-gray-1 h-10'>
        <button type='button'>
          Войти
        </button>
      </DialogTrigger>

      <DialogContent className="text-center pt-8 gap-0">
        <h2 className='text-3xl font-bold mb-[6px]'>Войти</h2>
        <p className='text-text-3 mb-[18px]'>Войдите используя ваш email</p>
        <LoginForm />

        <p className='my-[14px] text-text-3 leading-5'>Продолжая вы соглашаетесь с нашими пока что не существующими <span className='text-text-2 font-medium'>условиями</span></p>

        <div className='pt-4 pb-3 border-t border-gray-2 font-medium'>
          <p><span className='text-text-3'>Нету аккаунта? </span><span className='cursor-pointer py-0.5 transition hover:border-b '>Регистрация</span></p>
          <p className='mt-1'>Восстановить пароль</p>
        </div>
      </DialogContent>
    </Dialog>
  )
};
export default Index