import { useGetBranchsQuery } from "../api/branchApi";

const useBranch = () => {
  const { data } = useGetBranchsQuery();
  return data?.data?.records?.map((value) => {
    return {
      value: value?.branchId,
      label: value?.name,
    };
  });
};

export { useBranch };
