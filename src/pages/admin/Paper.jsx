import React from "react";
import { useDispatch } from "react-redux";
import { useGetPapersQuery } from "../../features/paper/api/paperApi";
import { setPage, setSearch } from "../../features/paper/slice/paperSlice";
import { usePaperParams } from "../../features/paper/hooks/usePaperParams";
import PaperTable from "../../features/paper/components/PaperTable";
import Pagination from "@/common/components/Pagination";
import TopHeader from "../../common/components/TopHeader";
import { useNavigate } from "react-router-dom";
import Filter from "../../features/paper/components/Filter";

const Paper = () => {
  const dispatch = useDispatch();
  const { search, filter, sort, page } = usePaperParams();
  const navigate = useNavigate();

  const [isFilterOpen, setisFilterOpen] = React.useState(false);

  const { data: paperData, isLoading } = useGetPapersQuery({
    search,
    filter,
    sort,
    page,
  });

  const papers = paperData?.data?.records || [];
  const totalPages = paperData?.data?.totalPages || 0;

  return (
    <div className="px-5">
      <TopHeader
        title="Papers"
        placeholder="Search Papers..."
        description="You can view Papers and their details here"
        btn1Text="Add New Paper"
        btn1Visible={true}
        btn1Fn={() => navigate("/dashboard/paper/add")}
        btn2Text="Add Filter"
        btn2Visible={true}
        btn2Fn={() => setisFilterOpen(true)}
        handleSearch={(query) => dispatch(setSearch(query))}
      />
      <Filter isOpen={isFilterOpen} onClose={() => setisFilterOpen(false)} />

      <PaperTable papers={papers} isLoading={isLoading} />
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={(page) => dispatch(setPage(page))}
      />
    </div>
  );
};

export default Paper;
