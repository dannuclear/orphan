import { rqClient } from '@shared/api/instance'

const useCategoryPage = ({
    page = 0,
    size = 10,
    q }: { page?: number, size?: number, q?: string }) => {
    return rqClient.useQuery("get", "/api/v1/categories", {
        params: {
            query: {
                page,
                size,
                q
            }
        }
    })
}

export default useCategoryPage