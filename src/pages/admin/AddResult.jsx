import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/common/components/ui/button";
import Dropdown from "@/common/components/core/Dropdown";
import { useParams, useNavigate } from "react-router-dom";

import { useBranch } from "../../features/branch/hooks/useBranch";
import { useSemester } from "../../features/semester/hooks/useSemester";
import { useStudent } from "../../features/auth/hooks/useStudent";

import {
  useCreateResultMutation,
  useUpdateResultMutation,
  useGetResultByIdQuery,
} from "../../features/result/api/resultApi";

import { useSubjectKeyAndId } from "../../features/subject/hooks/useSubject";

const ResultForm = () => {
  const { resultId } = useParams();
  const navigate = useNavigate();

  const [createResult, { isLoading: creating }] = useCreateResultMutation();
  const [updateResult, { isLoading: updating }] = useUpdateResultMutation();
  const { data: resultData, isFetching } = useGetResultByIdQuery(resultId, {
    skip: !resultId,
  });

  const isEditMode = Boolean(resultId);
  const isLoading = creating || updating || isFetching;

  const branches = useBranch();
  const semesters = useSemester();
  const subjectList = useSubjectKeyAndId();
  const [studentMarks, setStudentMarks] = useState({});

  const validationSchema = Yup.object({
    branch: Yup.string().required("Branch is required"),
    semester: Yup.string().required("Semester is required"),
  });

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleSubmit,
    handleChange,
    setFieldValue,
    resetForm,
    setValues,
  } = useFormik({
    initialValues: {
      branch: "",
      semester: "",
    },
    validationSchema,
    onSubmit: () => {}, // Actual submission handled separately
  });

  const filter = { role: "student" };
  if (values.branch) filter.branch = values.branch;
  if (values.semester) filter.semester = values.semester;

  const students = useStudent(filter);

  useEffect(() => {
    if (isEditMode && resultData?.data) {
      setValues({
        branch: resultData.data.branch,
        semester: resultData.data.semester,
      });

      const initialMarks = {};
      resultData.data.results?.forEach((item) => {
        initialMarks[item.studentId] = item.marks;
      });
      setStudentMarks(initialMarks);
    }
  }, [resultData, isEditMode]);

  const handleMarksChange = (studentId, subjectCode, value) => {
    setStudentMarks((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [subjectCode]: value,
      },
    }));
  };

  const onSubmit = async () => {
    try {
      const payload = Object.entries(studentMarks).map(
        ([studentId, marks]) => ({
          studentId,
          branch: values.branch,
          semester: values.semester,
          marks,
        })
      );

      const response = isEditMode
        ? await updateResult({ id: resultId, results: payload })
        : await createResult({ results: payload });

      if (response?.data?.success) {
        resetForm();
        navigate("/dashboard/result");
      }
    } catch (error) {
      console.error("Failed to submit result:", error);
    }
  };

  return (
    <div className="container mx-auto p-5 max-w-7xl">
      <h2 className="text-xl font-semibold mb-6">
        {isEditMode ? "Edit Result" : "Add Result"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Dropdown
          name="branch"
          id="branch"
          label="Branch"
          placeholder="Select branch"
          value={values.branch}
          onChange={(val) => setFieldValue("branch", val)}
          onBlur={handleBlur}
          options={branches}
          errors={errors.branch}
          touched={touched.branch}
        />

        <Dropdown
          name="semester"
          id="semester"
          label="Semester"
          placeholder="Select semester"
          value={values.semester}
          onChange={(val) => setFieldValue("semester", val)}
          onBlur={handleBlur}
          options={semesters}
          errors={errors.semester}
          touched={touched.semester}
        />

        {students?.length > 0 && subjectList?.length > 0 && (
          <div className="overflow-x-auto mt-6 border rounded-md">
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-4 py-2 text-left">Student Name</th>
                  {subjectList.map((subject) => (
                    <th
                      key={subject.name}
                      className="border px-4 py-2 text-center"
                    >
                      {subject.value}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr
                    key={student.value}
                    className="odd:bg-white even:bg-gray-50"
                  >
                    <td className="border px-4 py-2">{student.label}</td>
                    {subjectList.map((subject) => (
                      <td
                        key={subject.value}
                        className="border px-4 py-2 text-center"
                      >
                        <input
                          type="number"
                          min="0"
                          className="w-20 px-2 py-1 border rounded"
                          placeholder="Marks"
                          value={
                            studentMarks?.[student.value]?.[subject.label] ?? ""
                          }
                          onChange={(e) =>
                            handleMarksChange(
                              student.value,
                              subject.label,
                              e.target.value
                            )
                          }
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Button
          type="button"
          className="w-full bg-blue-600 text-white py-2 mt-6"
          loading={isLoading}
          onClick={onSubmit}
        >
          {isEditMode ? "Update Results" : "Add Results"}
        </Button>
      </form>
    </div>
  );
};

export default ResultForm;
