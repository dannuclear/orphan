import { fetchClient, rqClient } from "@shared/api/instance"
import { queryClient } from "@shared/api/query-client"
import type { User } from "@shared/api/schema"

export async function getCurrentUser(): Promise<User | null> {
    const { queryKey } = rqClient.queryOptions("get", "/api/v1/users/current")
    const cachedUser = queryClient.getQueryData(queryKey)
    if (cachedUser) return cachedUser
    try {
        const { data: user } = await fetchClient.GET("/api/v1/users/current")
        if (!user) return null
        queryClient.setQueryData(queryKey, user)
        return user
    }
    catch {
        return null
    }
}