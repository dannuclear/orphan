import { rqClient } from '@shared/api/instance'

export const useUser = (id?: number) => {
  return rqClient.useQuery(
    'get',
    '/api/v1/users/{id}',
    {
      params: {
        path: { id: id as number }
      }
    },
    { enabled: typeof id === 'number' }
  )
}
