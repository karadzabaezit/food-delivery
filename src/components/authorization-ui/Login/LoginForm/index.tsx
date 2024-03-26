import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/shared-ui/Form/form"
import useLoginScheme from "@/hooks/useLoginScheme"

export function LoginForm() {
  const { form, onSubmit } = useLoginScheme();

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 text-start">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <input placeholder="name" {...field} className="h-12 w-full px-[14px]" />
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
                <input placeholder="password" {...field} className="h-12 w-full px-[14px]" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <button type="submit" className="w-full h-12 bg-primary hover:bg-accent text-xl font-medium rounded-md">Submit</button>
      </form>
    </Form>
  )
}