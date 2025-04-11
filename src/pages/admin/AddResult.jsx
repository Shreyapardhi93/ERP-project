import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/common/components/ui/button";
import Dropdown from "@/common/components/core/Dropdown";
import TextInput from "@/common/components/core/TextInput";
import { useParams, useNavigate } from "react-router-dom";

// Replace these with actual hooks for fetching data
import { useBranch } from "../../features/branch/hooks/useBranch";
import { useSemester } from "../../features/semester/hooks/useSemester";
import { useStudent } from "../../features/auth/hooks/useStudent";

import {
  useCreateResultMutation,
  useUpdateResultMutation,
  useGetResultByIdQuery,
} from "../../features/result/api/resultApi";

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

  const validationSchema = Yup.object({
    branch: Yup.string().required("Branch is required"),
    semester: Yup.string().required("Semester is required"),
    studentId: Yup.string().required("Student is required"),
    marksObtained: Yup.number()
      .required("Marks are required")
      .min(0, "Marks cannot be negative"),
  });

  const {
    values,
    errors,
    touched,
    handleSubmit,
    handleBlur,
    handleChange,
    setFieldValue,
    resetForm,
    setValues,
  } = useFormik({
    initialValues: {
      branch: "",
      semester: "",
      studentId: "",
      marksObtained: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        let response;
        if (isEditMode) {
          response = await updateResult({ id: resultId, ...values });
        } else {
          response = await createResult(values);
        }

        const { success } = response.data;
        if (success) {
          resetForm();
          navigate("/dashboard/result");
        }
      } catch (error) {
        console.error("Failed to save result:", error);
      }
    },
  });

  const branches = useBranch();
  const semesters = useSemester();

  const filter = {
    role: "student",
  };

  if (values.branch) {
    filter.branch = values.branch;
  }
  if (values.semester) {
    filter.semester = values.semester;
  }

  const students = useStudent(filter);

  useEffect(() => {
    if (isEditMode && resultData?.data) {
      setValues({
        branch: resultData.data.branch,
        semester: resultData.data.semester,
        studentId: resultData.data.studentId,
        marksObtained: resultData.data.marksObtained,
      });
    }
  }, [resultData, isEditMode]);

  return (
    <div className="container mx-auto p-5 max-w-md">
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

        <Dropdown
          name="studentId"
          id="studentId"
          label="Student"
          placeholder="Select student"
          value={values.studentId}
          onChange={(val) => setFieldValue("studentId", val)}
          onBlur={handleBlur}
          options={students}
          errors={errors.studentId}
          touched={touched.studentId}
        />

        <TextInput
          name="marksObtained"
          id="marksObtained"
          label="Marks Obtained"
          placeholder="Enter marks"
          value={values.marksObtained}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors.marksObtained}
          touched={touched.marksObtained}
        />

        <Button
          type="submit"
          className="w-full bg-blue-600 text-white py-2"
          loading={isLoading}
        >
          {isEditMode ? "Update Result" : "Add Result"}
        </Button>
      </form>
    </div>
  );
};

export default ResultForm;
