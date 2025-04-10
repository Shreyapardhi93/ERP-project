import { useGetUsersQuery } from "../api/userApi";

const useStudent = () => {
  const { data } = useGetUsersQuery({
    filter: {
      role: "student",
    },
  });
  return data?.data?.records?.map((value) => {
    return {
      value: value?.userId,
      label: value?.name,
    };
  });
};

export { useStudent };
