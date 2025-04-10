import React from "react";
import { useDispatch } from "react-redux";
import { useGetSemestersQuery } from "../../features/semester/api/semesterApi";
import {
  setPage,
  setSearch,
} from "../../features/semester/slice/semesterSlice";
import { useSemesterParams } from "../../features/semester/hooks/useSemesterParams";
import SemesterTable from "../../features/semester/components/Table";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";

const Semester = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = useSemesterParams();
  const navigate = useNavigate();

  const { data: semesterData, isLoading } = useGetSemestersQuery({
    search,
    filter,
    sort,
    page,
  });

  const semesters = semesterData?.data?.records || [];
  const totalPages = semesterData?.data?.totalPages || 0;

  return (
    <div className="px-5">
      <TopHeader
        title="Semesters"
        placeholder="Search Semesters..."
        description="You can view Semesters and their details here"
        btn1Text="Add New Semester"
        btn1Visible={true}
        btn1Fn={() => navigate("/dashboard/semester/add")}
        btn2Text="Add Filter"
        handleSearch={(query) => dispatch(setSearch(query))}
      />
      <SemesterTable semesters={semesters} isLoading={isLoading} />
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Semester;
