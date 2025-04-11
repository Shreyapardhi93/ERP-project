import React from "react";
import { useDispatch } from "react-redux";
import { useGetManualsQuery } from "../../features/manual/api/manualApi";
import { setPage, setSearch } from "../../features/manual/slice/manualSlice";
import { useManualParams } from "../../features/manual/hooks/useManualParams";
import ManualTable from "../../features/manual/components/ManualTable";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";
import Filter from "../../features/manual/components/Filter";

const Manual = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = useManualParams();
  const navigate = useNavigate();
  const [isFilterOpen, setisFilterOpen] = React.useState(false);

  const { data: manualData, isLoading } = useGetManualsQuery({
    search,
    filter,
    sort,
    page,
  });

  const manuals = manualData?.data?.records || [];
  const totalPages = manualData?.data?.totalPages || 0;

  return (
    <div className="px-5">
      <TopHeader
        title="Manuals"
        placeholder="Search Manuals..."
        description="You can view Manuals and their details here"
        btn1Text="Add New Manual"
        btn1Visible={true}
        btn1Fn={() => navigate("/dashboard/manual/add")}
        btn2Text="Add Filter"
        btn2Visible={true}
        btn2Fn={() => setisFilterOpen(true)}
        handleSearch={(query) => dispatch(setSearch(query))}
      />

      <Filter isOpen={isFilterOpen} onClose={() => setisFilterOpen(false)} />

      <ManualTable manuals={manuals} isLoading={isLoading} />
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Manual;
