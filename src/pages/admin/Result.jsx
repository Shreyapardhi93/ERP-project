import React from "react";
import { useDispatch } from "react-redux";
import { useGetResultsQuery } from "../../features/result/api/resultApi";
import { setPage, setSearch } from "../../features/result/slice/resultSlice";
import { useResultParams } from "../../features/result/hooks/useResultParams";
import ResultTable from "../../features/result/components/ResultTable";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";

const Result = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = useResultParams();
  const navigate = useNavigate();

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
        handleSearch={(query) => dispatch(setSearch(query))}
      />
      <ResultTable results={results} isLoading={isLoading} />
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Result;
