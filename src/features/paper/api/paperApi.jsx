import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "../../../app/utils/baseQuery";

export const paperApi = createApi({
  reducerPath: "paperApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Papers"], // Add tag types for caching and invalidation
  endpoints: (builder) => ({
    getPapers: builder.query({
      query: (data) => ({
        url: `/paper/get/all`,
        method: "POST",
        body: data,
      }),
      providesTags: ["Papers"], // Mark this query as providing the "Papers" tag
    }),

    createPaper: builder.mutation({
      query: (data) => ({
        url: `/paper/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Papers"], // Mark this query as providing the "Papers" tag
    }),

    updatePaper: builder.mutation({
      query: (data) => ({
        url: `/paper`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Papers"], // Invalidate the "Papers" tag to refetch data
    }),

    deletePaper: builder.mutation({
      query: (PaperId) => ({
        url: `/paper/${PaperId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Papers"], // Invalidate the "Papers" tag to refetch data
    }),

    getPaperById: builder.query({
      query: (PaperId) => `/paper/${PaperId}`,
      providesTags: ["PaperById"], // Mark this query as providing the "PaperById" tag
    }),
  }),
});

export const {
  useCreatePaperMutation,
  useGetPapersQuery,
  useDeletePaperMutation,
  useUpdatePaperMutation,
  useGetPaperByIdQuery,
} = paperApi;
