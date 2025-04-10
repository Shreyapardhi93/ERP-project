import React from "react";
import { useDispatch } from "react-redux";
import { useGetAttendancesQuery } from "../../features/attendance/api/attendanceApi";
import {
  setPage,
  setSearch,
} from "../../features/attendance/slice/attendanceSlice";
import { useAttendanceParams } from "../../features/attendance/hooks/useAttendanceParams";
import AttendanceTable from "../../features/attendance/components/AttendanceTable";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";

const Attendance = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = useAttendanceParams();
  const navigate = useNavigate();

  const { data: attendanceData, isLoading } = useGetAttendancesQuery({
    search,
    filter,
    sort,
    page,
  });

  const attendences = attendanceData?.data?.records || [];
  const totalPages = attendanceData?.data?.totalPages || 0;

  return (
    <div className="px-5">
      <TopHeader
        title="Attendences"
        placeholder="Search Attendences..."
        description="You can view Attendences and their details here"
        btn1Text="Add New Attendance"
        btn1Visible={true}
        btn1Fn={() => navigate("/dashboard/attendence/add")}
        btn2Text="Add Filter"
        handleSearch={(query) => dispatch(setSearch(query))}
      />
      <AttendanceTable attendences={attendences} isLoading={isLoading} />
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Attendance;
