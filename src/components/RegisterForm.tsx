import { useRegisterMutation } from "../api/baseApi"
import { useForm } from "react-hook-form"

interface RegisterData {
    email: string;
    password: string;
}

export function RegisterForm() {
    const {register, handleSubmit} = useForm<RegisterData>()
    const [registerUser] = useRegisterMutation()
    function onSubmit(data: RegisterData) {
        registerUser(data)
    }
    return (
        <div>
            <form onSubmit = {handleSubmit(onSubmit)}>
                <input type="email" placeholder="Введіть електронну пошту" required {...register("email")}/>
                <input type="password" placeholder="Введіть пароль" required {...register("password")} />
                <button type="submit">Зареєструватись</button>
            </form>
        </div>
    )
}


