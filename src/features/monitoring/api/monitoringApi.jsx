import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "../../../app/utils/baseQuery";

export const monitoringApi = createApi({
  reducerPath: "monitoringApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Monitoring"], // Add tag types for caching and invalidation
  endpoints: (builder) => ({
    getMonitoring: builder.query({
      query: (data) => ({
        url: `/monitoring/get/all`,
        method: "POST",
        body: data,
      }),
      providesTags: ["Monitoring"], // Mark this query as providing the "Monitoring" tag
    }),

    createMonitoring: builder.mutation({
      query: (data) => ({
        url: `/monitoring/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Monitoring"], // Mark this query as providing the "Monitoring" tag
    }),

    updateMonitoring: builder.mutation({
      query: (data) => ({
        url: `/monitoring`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Monitoring"], // Invalidate the "Monitoring" tag to refetch data
    }),

    deleteMonitoring: builder.mutation({
      query: (MonitoringId) => ({
        url: `/monitoring/${MonitoringId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Monitoring"], // Invalidate the "Monitoring" tag to refetch data
    }),

    getMonitoringById: builder.query({
      query: (MonitoringId) => `/monitoring/${MonitoringId}`,
      providesTags: ["MonitoringById"], // Mark this query as providing the "MonitoringById" tag
    }),
  }),
});

export const {
  useCreateMonitoringMutation,
  useGetMonitoringQuery,
  useDeleteMonitoringMutation,
  useUpdateMonitoringMutation,
  useGetMonitoringByIdQuery,
} = monitoringApi;
