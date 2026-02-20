import type { components, paths } from "./generated"

export type ApiPaths = paths
export type ApiComponents = components

// export type PersonRow = ApiComponents["schemas"]["PersonRow"]
// export type Category = ApiComponents["schemas"]["Category"]
// export type RequestType = ApiComponents["schemas"]["RequestType"]
export type User = ApiComponents["schemas"]["UserDTO"]
// export type Organization = ApiComponents["schemas"]["Organization"]
export type Person = ApiComponents["schemas"]["Person"]
export type CreatePersonRequest = ApiComponents["schemas"]["CreatePersonRequest"]
export type UpdatePersonRequest = ApiComponents["schemas"]["UpdatePersonRequest"]
export type Category = ApiComponents["schemas"]["Category"]
export type SocialInstitution = ApiComponents["schemas"]["SocialInstitution"]
// export type Status = ApiComponents["schemas"]["ChangeStatusRequest"]
// export type Attachment = ApiComponents["schemas"]["Attachment"]
// export type History = ApiComponents["schemas"]["HistoryDTO"]

export type SearchResultDTO = { objectid: number, fullName: string, objectguid: string, level: number }

// export type Meta = ApiComponents["schemas"]["Meta"]
// export type ItemWithMeta = { meta?: Meta }

export type PageType = {
    page?: number,
    size?: number,
    sort?: string[],
}

export type ApiPathsWithoutParams = {
    [K in keyof ApiPaths]: K extends `${string}{${string}}${string}` ? never : K;
}[keyof ApiPaths];

export type NumberOrNew = number | 'new'

type ExtractPathsWithPagination<T extends Record<string, any>> = {
    [Path in keyof T as T[Path] extends {
        get: {
            parameters: {
                query?: infer Query;
            };
        };
    } ? (Query extends { page?: number, size?: number } ? Path : never) : never]: T[Path];
};

export type PaginatedPaths = ExtractPathsWithPagination<ApiPaths>;