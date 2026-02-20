import { rqClient } from '@shared/api/instance'

const useUpdatePerson = () => {
    return rqClient.useMutation("put", "/api/v1/persons/{id}")
}

export default useUpdatePerson