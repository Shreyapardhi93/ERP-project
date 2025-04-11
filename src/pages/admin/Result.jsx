import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useGetResultsQuery } from "../../features/result/api/resultApi";
import { setPage, setSearch } from "../../features/result/slice/resultSlice";
import { useResultParams } from "../../features/result/hooks/useResultParams";
import ResultTable from "../../features/result/components/ResultTable";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";
import Filter from "../../features/result/components/Filter";

const Result = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = useResultParams();
  const navigate = useNavigate();
  const [isFilterOpen, setisFilterOpen] = useState(false);

  const { data: resultData, isLoading } = useGetResultsQuery({
    search,
    filter,
    sort,
    page,
  });

  const results = resultData?.data?.records || [];
  const totalPages = resultData?.data?.totalPages || 0;

  return (
    <div className="px-5">
      <TopHeader
        title="Results"
        placeholder="Search Results..."
        description="You can view Results and their details here"
        btn1Text="Add New Result"
        btn1Visible={true}
        btn1Fn={() => navigate("/dashboard/result/add")}
        btn2Text="Add Filter"
        btn2Visible={true}
        btn2Fn={() => setisFilterOpen(true)}
        handleSearch={(query) => dispatch(setSearch(query))}
      />
      <ResultTable results={results} isLoading={isLoading} />

      <Filter isOpen={isFilterOpen} onClose={() => setisFilterOpen(false)} />

      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Result;
