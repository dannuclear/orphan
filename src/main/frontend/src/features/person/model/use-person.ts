import { rqClient } from '@shared/api/instance'

const usePerson = (id: number | undefined) => {
    return rqClient.useQuery("get", "/api/v1/persons/{id}", {
        params: {
            path: {
                id: id as number
            }
        }
    }, { enabled: Number.isInteger(id) })
}

export default usePerson