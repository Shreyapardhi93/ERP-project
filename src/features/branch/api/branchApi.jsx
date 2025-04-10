import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "../../../app/utils/baseQuery";

export const branchApi = createApi({
  reducerPath: "branchApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Branchs"], // Add tag types for caching and invalidation
  endpoints: (builder) => ({
    getBranchs: builder.query({
      query: (data) => ({
        url: `/branch/get/all`,
        method: "POST",
        body: data,
      }),
      providesTags: ["Branchs"], // Mark this query as providing the "Branchs" tag
    }),

    createBranch: builder.mutation({
      query: (data) => ({
        url: `/branch/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Branchs"], // Mark this query as providing the "Branchs" tag
    }),

    updateBranch: builder.mutation({
      query: (data) => ({
        url: `/branch`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Branchs"], // Invalidate the "Branchs" tag to refetch data
    }),

    deleteBranch: builder.mutation({
      query: (BranchId) => ({
        url: `/branch/${BranchId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Branchs"], // Invalidate the "Branchs" tag to refetch data
    }),

    getBranchById: builder.query({
      query: (BranchId) => `/branch/${BranchId}`,
      providesTags: ["BranchById"], // Mark this query as providing the "BranchById" tag
    }),
  }),
});

export const {
  useCreateBranchMutation,
  useGetBranchsQuery,
  useDeleteBranchMutation,
  useUpdateBranchMutation,
  useGetBranchByIdQuery,
} = branchApi;
