import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "../../../app/utils/baseQuery";

export const semesterApi = createApi({
  reducerPath: "semesterApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Semesters"], // Add tag types for caching and invalidation
  endpoints: (builder) => ({
    getSemesters: builder.query({
      query: (data) => ({
        url: `/semester/get/all`,
        method: "POST",
        body: data,
      }),
      providesTags: ["Semesters"], // Mark this query as providing the "Semesters" tag
    }),

    createSemester: builder.mutation({
      query: (data) => ({
        url: `/semester/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Semesters"], // Mark this query as providing the "Semesters" tag
    }),

    updateSemester: builder.mutation({
      query: (data) => ({
        url: `/semester`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Semesters"], // Invalidate the "Semesters" tag to refetch data
    }),

    deleteSemester: builder.mutation({
      query: (SemesterId) => ({
        url: `/semester/${SemesterId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Semesters"], // Invalidate the "Semesters" tag to refetch data
    }),

    getSemesterById: builder.query({
      query: (SemesterId) => `/semester/${SemesterId}`,
      providesTags: ["SemesterById"], // Mark this query as providing the "SemesterById" tag
    }),
  }),
});

export const {
  useCreateSemesterMutation,
  useGetSemestersQuery,
  useDeleteSemesterMutation,
  useUpdateSemesterMutation,
  useGetSemesterByIdQuery,
} = semesterApi;
