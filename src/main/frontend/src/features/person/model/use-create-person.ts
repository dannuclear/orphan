import { rqClient } from '@shared/api/instance'

const useCreatePerson = () => {
    return rqClient.useMutation("post", "/api/v1/persons")
}

export default useCreatePerson