import { rqClient } from "@shared/api/instance";

export const useDeleteUser = () => {
    const { mutate } = rqClient.useMutation('delete', '/api/v1/users/{id}')
    return {
        remove: mutate
    }
}