import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setPage, setSearch } from "../../features/subject/slice/subjectSlice";
import SubjectTable from "../../features/subject/components/Table";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";
import { useGetSubjectsQuery } from "../../features/subject/api/subjectApi";
import { useSubjectParams } from "../../features/subject/hooks/useSubjectParmas";
import Filter from "../../features/subject/components/Filter";

const Subject = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = useSubjectParams();
  const navigate = useNavigate();
  const [isFilterOpen, setisFilterOpen] = useState(false);

  const { data: branchData, isLoading } = useGetSubjectsQuery({
    search,
    filter,
    sort,
    page,
  });

  const subjects = branchData?.data?.records || [];
  const totalPages = branchData?.data?.totalPages || 0;

  return (
    <div className="px-5">
      <TopHeader
        title="Subject"
        placeholder="Search Subject..."
        description="You can view Subject and their details here"
        btn1Text="Add New Subject"
        btn1Visible={true}
        btn1Fn={() => navigate("/dashboard/subject/add")}
        btn2Text="Add Filter"
        btn2Visible={true}
        btn2Fn={() => setisFilterOpen(true)}
        handleSearch={(query) => dispatch(setSearch(query))}
      />

      <Filter isOpen={isFilterOpen} onClose={() => setisFilterOpen(false)} />

      <SubjectTable subjects={subjects} isLoading={isLoading} />

      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Subject;
