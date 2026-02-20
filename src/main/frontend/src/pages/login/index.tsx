import { ROUTES } from "@shared/routes"
import { LoginForm } from "@widgets/auth"
import { useLogin } from "@widgets/auth/useLogin"
import { useNavigate } from "react-router"

export const LoginPage = () => {
    const navigate = useNavigate()
    const { login, isError, error } = useLogin(
        {
            onSuccess: () => navigate(ROUTES.ROOT)
        })

    return (
        <LoginForm onSubmit={login} isError={isError} errorMessage={error?.message} />
    )
}

export { LoginPage as Component }

