import { useGetSubjectsQuery } from "../api/subjectApi";

const useSubject = (filter) => {
  const { data } = useGetSubjectsQuery({
    filter,
  });
  return data?.data?.records?.map((value) => {
    return {
      value: value?.subjectId,
      label: value?.name,
    };
  });
};
const useSubjectKey = (filter) => {
  const { data } = useGetSubjectsQuery({
    filter,
  });
  return data?.data?.records?.map((value) => {
    return {
      value: value?.key,
      label: value?.name,
    };
  });
};

const useSubjectKeyAndId = (filter) => {
  const { data } = useGetSubjectsQuery({
    filter,
  });
  return data?.data?.records?.map((value) => {
    return {
      value: value?.key,
      label: value?.subjectId,
    };
  });
};

export { useSubject, useSubjectKey, useSubjectKeyAndId };
