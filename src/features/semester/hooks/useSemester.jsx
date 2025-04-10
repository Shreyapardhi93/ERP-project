import { useGetSemestersQuery } from "../api/semesterApi";

const useSemester = () => {
  const { data } = useGetSemestersQuery();
  return data?.data?.records?.map((value) => {
    return {
      value: value?.semesterId,
      label: value?.name,
    };
  });
};

export { useSemester };
