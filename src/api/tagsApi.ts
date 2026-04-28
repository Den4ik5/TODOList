import { baseApi } from './baseApi'
import type { Tag } from '../types'

export const tagsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTags: builder.query<Tag[], void>({
      query: () => '/tags',
      providesTags: (result) =>
        result
          ? [
              ...result.map((tag) => ({ type: 'Tag' as const, id: tag.id })),
              { type: 'Tag' as const, id: 'LIST' },
            ]
          : [{ type: 'Tag' as const, id: 'LIST' }],
    }),
    createTag: builder.mutation<Tag, Pick<Tag, 'name'>>({
      query: (body) => ({
        url: '/tags',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Tag', id: 'LIST' }],
    }),
  }),
})

export const { useGetTagsQuery, useCreateTagMutation } = tagsApi
