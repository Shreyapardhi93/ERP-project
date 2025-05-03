import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import useSuspense from "../../common/hooks/useSuspense";
import { useSelector } from "react-redux";
import Student from "../../pages/admin/Student";

// Admin Files
const AdminDashboard = React.lazy(() => import("../../pages/admin/Dashboard"));
const UserProfile = React.lazy(() => import("../../pages/admin/UserProfile"));
const Branch = React.lazy(() => import("../../pages/admin/Branch"));
const Subject = React.lazy(() => import("../../pages/admin/Subject"));
const Semester = React.lazy(() => import("../../pages/admin/Semester"));
const Result = React.lazy(() => import("../../pages/admin/Result"));
const Paper = React.lazy(() => import("../../pages/admin/Paper"));
const Manual = React.lazy(() => import("../../pages/admin/Manual"));
const Attendence = React.lazy(() => import("../../pages/admin/Attendence"));
const AddBranch = React.lazy(() => import("../../pages/admin/AddBranch"));
const AddSemester = React.lazy(() => import("../../pages/admin/AddSemster"));
const AddSubject = React.lazy(() => import("../../pages/admin/AddSubject"));
const AddResult = React.lazy(() => import("../../pages/admin/AddResult"));
const AddPaper = React.lazy(() => import("../../pages/admin/AddPaper"));
const AddAttendence = React.lazy(() =>
  import("../../pages/admin/AddAttendence")
);
const AddManual = React.lazy(() => import("../../pages/admin/AddManual"));
const User = React.lazy(() => import("../../pages/admin/User"));
const AddUser = React.lazy(() => import("../../pages/admin/AddUser"));
const Login = React.lazy(() => import("../../pages/public/Login"));
const Forgot = React.lazy(() => import("../../pages/public/Forgot"));
const PasswordReset = React.lazy(() =>
  import("../../pages/public/PasswordReset")
);
const NotFoundPage = React.lazy(() => import("../../pages/public/NotFound"));
const Layout = React.lazy(() => import("../../pages/layouts/Layout"));
const AddTimeTable = React.lazy(() => import("../../pages/admin/AddTimeTable"));
const Monitroing = React.lazy(() => import("../../pages/admin/Monitoring"));
const LayoutSuspense = useSuspense(Layout);

// Admin Files
const AdminDashboardSuspense = useSuspense(AdminDashboard);
const AddTimeTableSuspense = useSuspense(AddTimeTable);
const SubjectSuspense = useSuspense(Subject);
const SemesterSuspense = useSuspense(Semester);
const ResultSuspense = useSuspense(Result);
const PaperSuspense = useSuspense(Paper);
const ManualSuspense = useSuspense(Manual);
const AttendenceSuspense = useSuspense(Attendence);
const BranchSuspense = useSuspense(Branch);
const NotFoundPageSuspense = useSuspense(NotFoundPage);
const UserSuspense = useSuspense(User);
const LoginSuspense = useSuspense(Login);
const ForgotSuspense = useSuspense(Forgot);
const PasswordResetSuspense = useSuspense(PasswordReset);
const AddUserSuspense = useSuspense(AddUser);
const ProfileSuspense = useSuspense(UserProfile);
const AddBranchSuspense = useSuspense(AddBranch);
const AddSemesterSuspense = useSuspense(AddSemester);
const AddSubjectSuspense = useSuspense(AddSubject);
const AddPaperSuspense = useSuspense(AddPaper);
const AddManualSuspense = useSuspense(AddManual);
const AddAttendenceSuspense = useSuspense(AddAttendence);
const AddResultSuspense = useSuspense(AddResult);
const MonitoringSuspense = useSuspense(Monitroing);

function AppRoute() {
  const { authorized, role } = useSelector((state) => state.auth);
  return (
    <BrowserRouter>
      <Routes>
        {authorized ? (
          <Route path="/" element={<LayoutSuspense />}>
            <Route
              path="/dashboard"
              index
              element={<AdminDashboardSuspense />}
            />
            <Route path="/dashboard/branch" element={<BranchSuspense />} />
            <Route path="/dashboard/subject" element={<SubjectSuspense />} />
            <Route path="/dashboard/semester" element={<SemesterSuspense />} />
            <Route path="/dashboard/result" element={<ResultSuspense />} />
            <Route path="/dashboard/paper" element={<PaperSuspense />} />
            <Route path="/dashboard/manual" element={<ManualSuspense />} />
            <Route
              path="/dashboard/timetable"
              element={<AddTimeTableSuspense />}
            />
            <Route
              path="/dashboard/attendence"
              element={<AttendenceSuspense />}
            />
            <Route path="/dashboard/users" element={<UserSuspense />} />
            <Route path="/dashboard/students" element={<Student />} />
            <Route
              path="/dashboard/monitoring"
              element={<MonitoringSuspense />}
            />
            <Route
              path="/dashboard/branch/add"
              element={<AddBranchSuspense />}
            />
            <Route
              path="/dashboard/subject/add"
              element={<AddSubjectSuspense />}
            />
            <Route
              path="/dashboard/attendence/add"
              element={<AddAttendenceSuspense />}
            />

            <Route
              path="/dashboard/semester/add"
              element={<AddSemesterSuspense />}
            />
            <Route path="/dashboard/paper/add" element={<AddPaperSuspense />} />
            <Route
              path="/dashboard/manual/add"
              element={<AddManualSuspense />}
            />
            <Route
              path="/dashboard/result/add"
              element={<AddResultSuspense />}
            />
            <Route
              path="/dashboard/result/edit/:resultId"
              element={<AddResultSuspense />}
            />
            <Route
              path="/dashboard/semester/edit/:semesterId"
              element={<AddSemesterSuspense />}
            />
            <Route
              path="/dashboard/branch/edit/:branchId"
              element={<AddBranchSuspense />}
            />
            <Route
              path="/dashboard/subject/edit/:subjectId"
              element={<AddSubjectSuspense />}
            />

            <Route
              path="/dashboard/users/profile/:id"
              element={<ProfileSuspense />}
            />
            <Route path="/dashboard/users/add" element={<AddUserSuspense />} />

            <Route path="*" element={<NotFoundPageSuspense />} />
          </Route>
        ) : (
          <>
            <Route index path="/" element={<LoginSuspense />} />
            <Route path="/forgot" element={<ForgotSuspense />} />
            <Route path="/reset/:token" element={<PasswordResetSuspense />} />
            <Route path="*" element={<NotFoundPageSuspense />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoute;
