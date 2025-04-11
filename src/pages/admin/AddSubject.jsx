import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/common/components/ui/button";
import TextInput from "@/common/components/core/TextInput";
import {
  useCreateSubjectMutation,
  useUpdateSubjectMutation,
  useGetSubjectByIdQuery,
} from "../../features/subject/api/subjectApi";
import { useNavigate, useParams } from "react-router-dom";
import Dropdown from "@/common/components/core/Dropdown";
import { useSemester } from "../../features/semester/hooks/useSemester";
import { useBranch } from "../../features/branch/hooks/useBranch";

const SubjectForm = () => {
  const { subjectId } = useParams();
  const navigate = useNavigate();

  const [createSubject, { isLoading: creating }] = useCreateSubjectMutation();
  const [updateSubject, { isLoading: updating }] = useUpdateSubjectMutation();
  const { data: subjectData, isFetching } = useGetSubjectByIdQuery(subjectId, {
    skip: !subjectId,
  });

  const isEditMode = Boolean(subjectId);
  const isLoading = creating || updating || isFetching;

  const validationSchema = Yup.object({
    name: Yup.string().required("Subject name is required"),
    key: Yup.string().required("API key is required"),
  });

  const {
    values,
    errors,
    touched,
    handleSubmit,
    resetForm,
    setFieldValue,
    handleBlur,
    handleChange,
    setValues,
  } = useFormik({
    initialValues: {
      name: "",
      key: "",
      semester: "",
      branch: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        let response;

        if (isEditMode) {
          response = await updateSubject({ subjectId, ...values });
        } else {
          response = await createSubject(values);
        }

        const { success } = response.data;
        if (success) {
          resetForm();
          navigate(`/dashboard/subject`);
        }
      } catch (error) {
        console.error("Failed to save subject:", error);
      }
    },
  });

  const branches = useBranch();

  const semesters = useSemester({});

  // Prefill form in edit mode
  useEffect(() => {
    if (isEditMode && subjectData?.data) {
      setValues({
        name: subjectData.data.name || "",
        key: subjectData.data.key || "",
        semester: subjectData.data.semester || "",
        branch: subjectData.data.branch || "",
      });
    }
  }, [subjectData, isEditMode]);

  return (
    <div className="container mx-auto p-5 max-w-md">
      <h2 className="text-xl font-semibold mb-6">
        {isEditMode ? "Edit Subject" : "Add Subject"}
      </h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <TextInput
          name="name"
          label="Subject Name"
          placeholder="Enter subject name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors.name}
          touched={touched.name}
        />
        <TextInput
          name="key"
          label="Subject Code"
          placeholder="Subject code"
          value={values.key}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors.key}
          touched={touched.key}
        />

        <Dropdown
          name="branch"
          id="branch"
          label="Branch"
          placeholder="Select branch"
          value={values.branch}
          onChange={(e) => {
            setFieldValue("branch", e);
          }}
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
          onChange={(e) => {
            setFieldValue("semester", e);
          }}
          onBlur={handleBlur}
          options={semesters}
          errors={errors.semester}
          touched={touched.semester}
        />

        <Button
          type="submit"
          className="w-full bg-blue-600 text-white py-2"
          loading={isLoading}
        >
          {isEditMode ? "Update Subject" : "Add Subject"}
        </Button>
      </form>
    </div>
  );
};

export default SubjectForm;
