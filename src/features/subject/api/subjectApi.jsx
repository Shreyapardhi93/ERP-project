import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "../../../app/utils/baseQuery";

export const subjectApi = createApi({
  reducerPath: "subjectApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Subjects"], // Add tag types for caching and invalidation
  endpoints: (builder) => ({
    getSubjects: builder.query({
      query: (data) => ({
        url: `/subject/get/all`,
        method: "POST",
        body: data,
      }),
      providesTags: ["Subjects"], // Mark this query as providing the "Subjects" tag
    }),

    createSubject: builder.mutation({
      query: (data) => ({
        url: `/subject/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Subjects"], // Mark this query as providing the "Subjects" tag
    }),

    updateSubject: builder.mutation({
      query: (data) => ({
        url: `/subject`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Subjects"], // Invalidate the "Subjects" tag to refetch data
    }),

    deleteSubject: builder.mutation({
      query: (SubjectId) => ({
        url: `/subject/${SubjectId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Subjects"], // Invalidate the "Subjects" tag to refetch data
    }),

    getSubjectById: builder.query({
      query: (SubjectId) => `/subject/${SubjectId}`,
      providesTags: ["SubjectById"], // Mark this query as providing the "SubjectById" tag
    }),
  }),
});

export const {
  useCreateSubjectMutation,
  useGetSubjectsQuery,
  useDeleteSubjectMutation,
  useUpdateSubjectMutation,
  useGetSubjectByIdQuery,
} = subjectApi;
