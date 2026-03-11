Instalace : 

1. react hook form - npm install react-hook-form
//zakladní hodnoty
import { useForm,type SubmitHandler } from "react-hook-form"

export function RegistrationForm() {
  return (
    <>
    <h2>Registrační formulář</h2>


interface Inputs {
  firstName: string
  lastName: string
}

const Form = () => {
  const { register, handleSubmit} = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input placeholder="Jméno" {...register('firstName')} />

      <input  placeholder="Příjmení" {...register('lastName')} />

      <button type="submit">Odeslat</button>
    </form>
  );
}
    </>
  )
}
2.
3.
