import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "../../../app/utils/baseQuery";

export const attendenceApi = createApi({
  reducerPath: "attendenceApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Attendances"], // Add tag types for caching and invalidation
  endpoints: (builder) => ({
    getAttendances: builder.query({
      query: (data) => ({
        url: `/attendence/get/all`,
        method: "POST",
        body: data,
      }),
      providesTags: ["Attendances"], // Mark this query as providing the "Attendances" tag
    }),

    createAttendance: builder.mutation({
      query: (data) => ({
        url: `/attendence/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Attendances"], // Mark this query as providing the "Attendances" tag
    }),

    updateAttendance: builder.mutation({
      query: (data) => ({
        url: `/attendence`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Attendances"], // Invalidate the "Attendances" tag to refetch data
    }),

    deleteAttendance: builder.mutation({
      query: (AttendanceId) => ({
        url: `/attendence/${AttendanceId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Attendances"], // Invalidate the "Attendances" tag to refetch data
    }),

    getAttendanceById: builder.query({
      query: (AttendanceId) => `/attendence/${AttendanceId}`,
      providesTags: ["AttendanceById"], // Mark this query as providing the "AttendanceById" tag
    }),
  }),
});

export const {
  useCreateAttendanceMutation,
  useGetAttendancesQuery,
  useDeleteAttendanceMutation,
  useUpdateAttendanceMutation,
  useGetAttendanceByIdQuery,
} = attendenceApi;
