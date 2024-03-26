import { FC, Suspense } from 'react';

import { useForm } from 'react-hook-form'

import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/shared-ui/Dialog"
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/shared-ui/Form/form';

interface Props { };

const Index: FC<Props> = () => {

  const form = useForm()
  return (
    <Dialog>
      <DialogTrigger asChild className='px-4 font-medium text-text-2 rounded-xl bg-gray-1 h-10'>
        <button type='button'>
          Войти
        </button>
      </DialogTrigger>

        <DialogContent className="text-center">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <input placeholder="shadcn" />
              </FormControl>
              <FormDescription>This is your public display name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </DialogContent>
    </Dialog>
  )
};
export default Index