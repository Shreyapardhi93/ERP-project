import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "../../../app/utils/baseQuery";

export const manualApi = createApi({
  reducerPath: "manualApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Manuals"], // Add tag types for caching and invalidation
  endpoints: (builder) => ({
    getManuals: builder.query({
      query: (data) => ({
        url: `/manual/get/all`,
        method: "POST",
        body: data,
      }),
      providesTags: ["Manuals"], // Mark this query as providing the "Manuals" tag
    }),

    createManual: builder.mutation({
      query: (data) => ({
        url: `/manual/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Manuals"], // Mark this query as providing the "Manuals" tag
    }),

    updateManual: builder.mutation({
      query: (data) => ({
        url: `/manual`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Manuals"], // Invalidate the "Manuals" tag to refetch data
    }),

    deleteManual: builder.mutation({
      query: (ManualId) => ({
        url: `/manual/${ManualId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Manuals"], // Invalidate the "Manuals" tag to refetch data
    }),

    getManualById: builder.query({
      query: (ManualId) => `/manual/${ManualId}`,
      providesTags: ["ManualById"], // Mark this query as providing the "ManualById" tag
    }),
  }),
});

export const {
  useCreateManualMutation,
  useGetManualsQuery,
  useDeleteManualMutation,
  useUpdateManualMutation,
  useGetManualByIdQuery,
} = manualApi;
