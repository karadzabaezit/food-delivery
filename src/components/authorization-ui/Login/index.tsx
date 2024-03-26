import { FC, Suspense } from 'react';

import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/shared-ui/Dialog"

interface Props { };

const Index: FC<Props> = () => {
  return (
    <Dialog>
      <DialogTrigger asChild className='px-4 font-medium text-text-2 rounded-xl bg-gray-1 h-10'>
        <button type='button'>
          Войти
        </button>
      </DialogTrigger>

      <Suspense>
        <DialogContent className="text-center">
          <h2 className='text-3xl font-bold leading-10'>Войти</h2>
          <p className='text-text-3 font-normal'>Войдите используя ваш email</p>

          forn
        </DialogContent>
      </Suspense>
    </Dialog>
  )
};
export default Index