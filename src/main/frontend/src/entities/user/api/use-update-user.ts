import { rqClient } from '@shared/api/instance'

export const useUpdateUser = () => rqClient.useMutation('put', '/api/v1/users/{id}')