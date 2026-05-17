import Image from "next/image";
import {z} from "zod";
import {Controller, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";

const schema = z.object( {
  name: z.string().min(10)
      .max(20),
  foo: z.number().min(10),
})

export default function Home() {

  const form = useForm( {
    resolver: zodResolver(schema),
    defaultValues: {
      name: 'foo',
      foo: 1
    }
  });


  return (
      <form>
        <Controller control={form.control} name="name"
        render={({field, fieldState, formState}) => <input {...field>}/>}/>

      </form>
  );
}
