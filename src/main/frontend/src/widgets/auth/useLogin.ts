import { fetchClient } from '@shared/api/instance'
import type { Credentials } from '@shared/auth'
import { useMutation } from '@tanstack/react-query'

type UseLoginProps = {
    onSuccess?: () => void,
    onError?: (e: Error) => void
}

const loginFn = async (credentials: Credentials) => {
    return await fetchClient.POST("/auth", {
        body: credentials,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        parseAs: "json"
    }).then((resp: { error?: { message: string, success: boolean } }) => {        
        if (!(resp?.error?.success ?? true))
            return Promise.reject(new Error(resp?.error?.message))
    })
}

export const useLogin = ({
    onSuccess,
    onError
}: UseLoginProps) => {
    const { mutate, isPending, isError, error } = useMutation({
        mutationKey: ["login"],
        mutationFn: loginFn,
        onSuccess: () => {
            if (onSuccess)
                onSuccess()
        },
        onError: (e) => {
            if (onError)
                onError(e)
        }
    })

    return {
        login: mutate,
        isLoggingIn: isPending,
        isError,
        error
    }
}
