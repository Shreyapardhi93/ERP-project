import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/common/components/ui/button";
import TextInput from "@/common/components/core/TextInput";
import {
  useCreateSemesterMutation,
  useUpdateSemesterMutation,
  useGetSemesterByIdQuery,
} from "../../features/semester/api/semesterApi";
import { useNavigate, useParams } from "react-router-dom";

const SemesterForm = () => {
  const { semesterId } = useParams();
  const navigate = useNavigate();

  const [createSemester, { isLoading: creating }] = useCreateSemesterMutation();
  const [updateSemester, { isLoading: updating }] = useUpdateSemesterMutation();
  const { data: semesterData, isFetching } = useGetSemesterByIdQuery(
    semesterId,
    {
      skip: !semesterId,
    }
  );

  const isEditMode = Boolean(semesterId);
  const isLoading = creating || updating || isFetching;

  const validationSchema = Yup.object({
    name: Yup.string().required("Semester name is required"),
    key: Yup.string().required("API key is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      key: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        let response;

        if (isEditMode) {
          response = await updateSemester({ semesterId, ...values });
        } else {
          response = await createSemester(values);
        }

        const { success } = response.data;
        if (success) {
          formik.resetForm();
          navigate(`/dashboard/semester`);
        }
      } catch (error) {
        console.error("Failed to save semester:", error);
      }
    },
  });

  // Prefill form in edit mode
  useEffect(() => {
    if (isEditMode && semesterData?.data) {
      formik.setValues({
        name: semesterData.data.name || "",
        key: semesterData.data.key || "",
      });
    }
  }, [semesterData, isEditMode]);

  return (
    <div className="container mx-auto p-5 max-w-md">
      <h2 className="text-xl font-semibold mb-6">
        {isEditMode ? "Edit Semester" : "Add Semester"}
      </h2>

      <form className="space-y-4" onSubmit={formik.handleSubmit}>
        <TextInput
          name="name"
          label="Semester Name"
          placeholder="Enter semester name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errors={formik.errors.name}
          touched={formik.touched.name}
        />

        <TextInput
          name="key"
          label="Semester Code"
          placeholder="Enter Semester Code"
          value={formik.values.key}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errors={formik.errors.key}
          touched={formik.touched.key}
        />

        <Button
          type="submit"
          className="w-full bg-blue-600 text-white py-2"
          loading={isLoading}
        >
          {isEditMode ? "Update Semester" : "Add Semester"}
        </Button>
      </form>
    </div>
  );
};

export default SemesterForm;
