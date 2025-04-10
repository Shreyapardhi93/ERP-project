import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/common/components/ui/button";
import TextInput from "@/common/components/core/TextInput";
import {
  useCreateBranchMutation,
  useUpdateBranchMutation,
  useGetBranchByIdQuery,
} from "../../features/branch/api/branchApi";
import { useNavigate, useParams } from "react-router-dom";

const BranchForm = () => {
  const { branchId } = useParams();
  const navigate = useNavigate();

  const [createBranch, { isLoading: creating }] = useCreateBranchMutation();
  const [updateBranch, { isLoading: updating }] = useUpdateBranchMutation();
  const { data: branchData, isFetching } = useGetBranchByIdQuery(branchId, {
    skip: !branchId,
  });

  const isEditMode = Boolean(branchId);
  const isLoading = creating || updating || isFetching;

  const validationSchema = Yup.object({
    name: Yup.string().required("Branch name is required"),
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
          response = await updateBranch({ branchId, ...values });
        } else {
          response = await createBranch(values);
        }

        const { success } = response.data;
        if (success) {
          formik.resetForm();
          navigate(`/dashboard/branch`);
        }
      } catch (error) {
        console.error("Failed to save branch:", error);
      }
    },
  });

  // Prefill form in edit mode
  useEffect(() => {
    if (isEditMode && branchData?.data) {
      formik.setValues({
        name: branchData.data.name || "",
        key: branchData.data.key || "",
      });
    }
  }, [branchData, isEditMode]);

  return (
    <div className="container mx-auto p-5 max-w-md">
      <h2 className="text-xl font-semibold mb-6">
        {isEditMode ? "Edit Branch" : "Add Branch"}
      </h2>

      <form className="space-y-4" onSubmit={formik.handleSubmit}>
        <TextInput
          name="name"
          label="Branch Name"
          placeholder="Enter branch name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errors={formik.errors.name}
          touched={formik.touched.name}
        />

        <TextInput
          name="key"
          label="Branch Code"
          placeholder="Branch code"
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
          {isEditMode ? "Update Branch" : "Add Branch"}
        </Button>
      </form>
    </div>
  );
};

export default BranchForm;
