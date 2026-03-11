import { useForm,type SubmitHandler, } from "react-hook-form"
import * as z from 'zod'; 
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  surName: z.string().trim().min(1, 'Surname is required'),
  email: z.string().email('Invalid email address'), 
  age: z.number().min(18, 'You must be at least 18 years old'),
  phone: z
    .string()
    .trim()
    .regex(/^(\+420)?\d{9}$/, 'Telefon musí mít 9 číslic a může začínat +420'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Confirm password must be at least 8 characters'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',

  path: ['confirmPassword'],
});

type  FormInputs = z.infer<typeof schema>;


export function RegistrationForm() {

const { register, handleSubmit, formState: { errors }  } = useForm<FormInputs>({
 resolver: zodResolver(schema),
 defaultValues: {
  firstName: 'Jméno',
  surName: 'Příjmení',
  email: 'email@example.com',
  age: 18,
  phone: '123456789',
  password: 'heslo111',
  confirmPassword: 'heslo111',
  },


}

)


const onSubmit: SubmitHandler<FormInputs> = (data) => {
  console.log(data)
}

  return (
    <>
        <h2>Registrační formulář</h2>


      <form onSubmit={handleSubmit(onSubmit)} className="form">
        {errors.firstName && <p>{errors.firstName.message}</p>}
        <input type="text"{...register('firstName')} /> 
  

       {errors.surName && <p>{errors.surName.message}</p>}
       <input type="text"{...register('surName')} />


        {errors.email && <p>{errors.email.message}</p>} 
        <input type="email"{...register('email')} />

        {errors.age && <p>{errors.age.message}</p>}
        <input type="number"{...register('age')} />

        {errors.phone && <p>{errors.phone.message}</p>}
        <input type="tel"{...register('phone')} />

        {errors.password && <p>{errors.password.message}</p>}

        <input type="password"{...register('password')} />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
        <input type="password"{...register('confirmPassword')} />


      <button type="submit">Odeslat</button>
    </form> 
    </> 
    ) }