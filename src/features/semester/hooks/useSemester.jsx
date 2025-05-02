import { useGetSemestersQuery } from "../api/semesterApi";

const useSemester = (filter) => {
  const { data } = useGetSemestersQuery({
    filter: filter,
  });
  return data?.data?.records?.map((value) => {
    return {
      value: value?.semesterId,
      label: value?.name,
    };
  });
};

export { useSemester };
