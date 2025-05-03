import React from "react";
import { useDispatch } from "react-redux";
import { useGetMonitoringQuery } from "../../features/monitoring/api/monitoringApi";
import {
  setPage,
  setSearch,
} from "../../features/monitoring/slice/monitoringSlice";
import { useMonitoringParams } from "../../features/monitoring/hooks/useMonitoringParamas";
import MonitoringTable from "../../features/monitoring/components/Table";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";
// import Filter from "../../features/monitoring/components/Filter";

const Monitoring = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = useMonitoringParams();
  const navigate = useNavigate();

  // const [isFilterOpen, setisFilterOpen] = React.useState(false);

  const { data: monitoringData, isLoading } = useGetMonitoringQuery({
    search,
    filter,
    sort,
    page,
  });

  const monitorings = monitoringData?.data?.records || [];
  const totalPages = monitoringData?.data?.totalPages || 0;

  return (
    <div className="px-5">
      <TopHeader
        title="Monitorings"
        placeholder="Search Monitorings..."
        description="You can view Monitorings and their details here"
        btn1Text="Add New Monitoring"
        // btn1Visible={true}
        btn1Fn={() => navigate("/dashboard/monitoring/add")}
        btn2Text="Add Filter"
        // btn2Visible={true}
        btn2Fn={() => setisFilterOpen(true)}
        handleSearch={(query) => dispatch(setSearch(query))}
      />
      {/* <Filter isOpen={isFilterOpen} onClose={() => setisFilterOpen(false)} />  */}

      <MonitoringTable monitorings={monitorings} isLoading={isLoading} />
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Monitoring;
