import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "../../../app/utils/baseQuery";

export const resultApi = createApi({
  reducerPath: "resultApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Results"], // Add tag types for caching and invalidation
  endpoints: (builder) => ({
    getResults: builder.query({
      query: (data) => ({
        url: `/result/get/all`,
        method: "POST",
        body: data,
      }),
      providesTags: ["Results"], // Mark this query as providing the "Results" tag
    }),

    createResult: builder.mutation({
      query: (data) => ({
        url: `/result/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Results"], // Mark this query as providing the "Results" tag
    }),

    updateResult: builder.mutation({
      query: (data) => ({
        url: `/result`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Results"], // Invalidate the "Results" tag to refetch data
    }),

    deleteResult: builder.mutation({
      query: (ResultId) => ({
        url: `/result/${ResultId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Results"], // Invalidate the "Results" tag to refetch data
    }),

    getResultById: builder.query({
      query: (ResultId) => `/result/${ResultId}`,
      providesTags: ["ResultById"], // Mark this query as providing the "ResultById" tag
    }),
  }),
});

export const {
  useCreateResultMutation,
  useGetResultsQuery,
  useDeleteResultMutation,
  useUpdateResultMutation,
  useGetResultByIdQuery,
} = resultApi;
