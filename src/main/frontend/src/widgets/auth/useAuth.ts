import { rqClient } from "@shared/api/instance"

export const useAuth = () => {
  const { data, isLoading, isError } =
    rqClient.useQuery("get", "/api/v1/users/current", undefined, {
      staleTime: 60_000,
      retry: false
    })

  return { user: data, isLoading, isError }
}