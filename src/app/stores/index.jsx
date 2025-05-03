// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../../features/auth/api/AuthApi";
import { userApi } from "../../features/auth/api/userApi";

//slices

import authSlice from "../../features/auth/slice/authSlice";
import branchSlice from "../../features/branch/slice/branchSlice";
import subjectSlice from "../../features/subject/slice/subjectSlice";
import semesterSlice from "../../features/semester/slice/semesterSlice";
import manualSlice from "../../features/manual/slice/manualSlice";
import paperSlice from "../../features/paper/slice/paperSlice";
import userSlice from "../../features/auth/slice/userSlice";
import attendenceSlice from "../../features/attendance/slice/attendanceSlice";
import resultSlice from "../../features/result/slice/resultSlice";
import monitoringSlice from "../../features/monitoring/slice/monitoringSlice";

import { branchApi } from "../../features/branch/api/branchApi";
import { subjectApi } from "../../features/subject/api/subjectApi";
import { semesterApi } from "../../features/semester/api/semesterApi";
import { manualApi } from "../../features/manual/api/manualApi";
import { paperApi } from "../../features/paper/api/paperApi";
import { attendenceApi } from "../../features/attendance/api/attendanceApi";
import { resultApi } from "../../features/result/api/resultApi";
import { monitoringApi } from "../../features/monitoring/api/monitoringApi";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    user: userSlice,
    branch: branchSlice,
    subject: subjectSlice,
    semester: semesterSlice,
    manual: manualSlice,
    paper: paperSlice,
    result: resultSlice,
    attendence: attendenceSlice,
    monitoring: monitoringSlice,
    [authApi.reducerPath]: authApi.reducer,
    [branchApi.reducerPath]: branchApi.reducer,
    [subjectApi.reducerPath]: subjectApi.reducer,
    [semesterApi.reducerPath]: semesterApi.reducer,
    [manualApi.reducerPath]: manualApi.reducer,
    [paperApi.reducerPath]: paperApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [attendenceApi.reducerPath]: attendenceApi.reducer,
    [resultApi.reducerPath]: resultApi.reducer,
    [monitoringApi.reducerPath]: monitoringApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      userApi.middleware,
      branchApi.middleware,
      subjectApi.middleware,
      semesterApi.middleware,
      manualApi.middleware,
      paperApi.middleware,
      attendenceApi.middleware,
      resultApi.middleware,
      monitoringApi.middleware
      // Add the API middleware
    ), // Add the API middleware
});
