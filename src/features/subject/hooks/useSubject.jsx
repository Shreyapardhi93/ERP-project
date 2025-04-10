import { useGetSubjectsQuery } from "../api/subjectApi";

const useSubject = () => {
  const { data } = useGetSubjectsQuery({
    branch: 1,
    semester: 3,
  });
  return data?.data?.records?.map((value) => {
    return {
      value: value?.subjectId,
      label: value?.name,
    };
  });
};

export { useSubject };
