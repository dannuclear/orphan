import { rqClient } from "@shared/api/instance";

export const useCreateUser = () => rqClient.useMutation('post', '/api/v1/users')