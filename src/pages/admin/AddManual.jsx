import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/common/components/ui/button";
import {
  useCreateManualMutation,
  useUpdateManualMutation,
  useGetManualByIdQuery,
} from "../../features/manual/api/manualApi";
import { useNavigate, useParams } from "react-router-dom";
import Dropdown from "@/common/components/core/Dropdown";
import { useSemester } from "../../features/semester/hooks/useSemester";
import { useBranch } from "../../features/branch/hooks/useBranch";
import UploadDocument from "../../common/components/core/UploadDocument";
import { useSubject } from "../../features/subject/hooks/useSubject";

const ManualForm = () => {
  const { manualId } = useParams();
  const navigate = useNavigate();

  const [createManual, { isLoading: creating }] = useCreateManualMutation();
  const [updateManual, { isLoading: updating }] = useUpdateManualMutation();
  const { data: manualData, isFetching } = useGetManualByIdQuery(manualId, {
    skip: !manualId,
  });

  const semesters = useSemester();
  const branches = useBranch();
  const subject = useSubject();

  const isEditMode = Boolean(manualId);
  const isLoading = creating || updating || isFetching;

  const validationSchema = Yup.object({
    name: Yup.string().required("Manual name is required"),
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
      semester: "",
      file: "",
      subject: "",
    },
    onSubmit: async (values) => {
      try {
        const formdata = new FormData();
        formdata.append("file", values.file);
        formdata.append("semester", values.semester);
        formdata.append("branch", values.branch);
        formdata.append("subject", values.subject);

        if (isEditMode) {
          formdata.append("manualId", manualId);
        }

        let response;

        if (isEditMode) {
          response = await updateManual(formdata);
        } else {
          response = await createManual(formdata);
        }

        const { success } = response.data;
        if (success) {
          resetForm();
          navigate(`/dashboard/manual`);
        }
      } catch (error) {
        console.error("Failed to save manual:", error);
      }
    },
  });

  // Prefill form in edit mode
  useEffect(() => {
    if (isEditMode && manualData?.data) {
      setValues({
        name: manualData.data.name || "",
        key: manualData.data.key || "",
      });
    }
  }, [manualData, isEditMode]);

  return (
    <div className="container mx-auto p-5 max-w-md">
      <h2 className="text-xl font-semibold mb-6">
        {isEditMode ? "Edit Manual" : "Add Manual"}
      </h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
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

        <Dropdown
          name="subject"
          id="subject"
          label="Subject"
          placeholder="Select subject"
          value={values.subject}
          onChange={(e) => {
            setFieldValue("subject", e);
          }}
          onBlur={handleBlur}
          options={subject}
          errors={errors.subject}
          touched={touched.subject}
        />

        <UploadDocument
          label="Upload Manual"
          Url={values.file}
          setUrl={(file) => setFieldValue("file", file)}
          errors={errors.file}
          touched={touched.file}
        />

        <Button
          type="submit"
          className="w-full bg-blue-600 text-white py-2"
          loading={isLoading}
        >
          {isEditMode ? "Update Manual" : "Add Manual"}
        </Button>
      </form>
    </div>
  );
};

export default ManualForm;
