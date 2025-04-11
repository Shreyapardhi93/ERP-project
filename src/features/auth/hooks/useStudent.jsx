import { useGetUsersQuery } from "../api/userApi";

const useStudent = (filter) => {
  const { data } = useGetUsersQuery({
    filter,
  });
  return data?.data?.records?.map((value) => {
    return {
      value: value?.userId,
      label: value?.name,
    };
  });
};

export { useStudent };
