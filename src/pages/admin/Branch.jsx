import React from "react";
import { useDispatch } from "react-redux";
import { useGetBranchsQuery } from "../../features/branch/api/branchApi";
import { setPage, setSearch } from "../../features/branch/slice/branchSlice";
import { useBranchParams } from "../../features/branch/hooks/useBranchParams";
import BranchTable from "../../features/branch/components/Table";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";

const Branch = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = useBranchParams();
  const navigate = useNavigate();

  const { data: branchData, isLoading } = useGetBranchsQuery({
    search,
    filter,
    sort,
    page,
  });

  const branches = branchData?.data?.records || [];
  const totalPages = branchData?.data?.totalPages || 0;

  return (
    <div className="px-5">
      <TopHeader
        title="Branches"
        placeholder="Search Branches..."
        description="You can view Branches and their details here"
        btn1Text="Add New Branch"
        btn1Visible={true}
        btn1Fn={() => navigate("/dashboard/branch/add")}
        btn2Text="Add Filter"
        handleSearch={(query) => dispatch(setSearch(query))}
      />
      <BranchTable branches={branches} isLoading={isLoading} />
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Branch;
