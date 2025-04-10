import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/common/components/ui/button";
import TextInput from "@/common/components/core/TextInput";
import {
  useCreatePaperMutation,
  useUpdatePaperMutation,
  useGetPaperByIdQuery,
} from "../../features/paper/api/paperApi";
import { useNavigate, useParams } from "react-router-dom";
import Dropdown from "@/common/components/core/Dropdown";
import { useSemester } from "../../features/semester/hooks/useSemester";
import { useBranch } from "../../features/branch/hooks/useBranch";
import UploadDocument from "../../common/components/core/UploadDocument";
import { useSubject } from "../../features/subject/hooks/useSubject";

const PaperForm = () => {
  const { paperId } = useParams();
  const navigate = useNavigate();

  const [createPaper, { isLoading: creating }] = useCreatePaperMutation();
  const [updatePaper, { isLoading: updating }] = useUpdatePaperMutation();
  const { data: paperData, isFetching } = useGetPaperByIdQuery(paperId, {
    skip: !paperId,
  });

  const semesters = useSemester();
  const branches = useBranch();
  const subject = useSubject();

  const isEditMode = Boolean(paperId);
  const isLoading = creating || updating || isFetching;

  const validationSchema = Yup.object({
    name: Yup.string().required("Paper name is required"),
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
      type: "",
      semester: "",
      file: "",
      subject: "",
    },
    onSubmit: async (values) => {
      try {
        const formdata = new FormData();
        formdata.append("file", values.file);
        formdata.append("type", values.type);
        formdata.append("semester", values.semester);
        formdata.append("branch", values.branch);
        formdata.append("subject", values.subject);

        if (isEditMode) {
          formdata.append("paperId", paperId);
        }

        let response;

        if (isEditMode) {
          response = await updatePaper(formdata);
        } else {
          response = await createPaper(formdata);
        }

        const { success } = response.data;
        if (success) {
          resetForm();
          navigate(`/dashboard/paper`);
        }
      } catch (error) {
        console.error("Failed to save paper:", error);
      }
    },
  });

  // Prefill form in edit mode
  useEffect(() => {
    if (isEditMode && paperData?.data) {
      setValues({
        name: paperData.data.name || "",
        key: paperData.data.key || "",
      });
    }
  }, [paperData, isEditMode]);

  return (
    <div className="container mx-auto p-5 max-w-md">
      <h2 className="text-xl font-semibold mb-6">
        {isEditMode ? "Edit Paper" : "Add Paper"}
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

        <Dropdown
          name="type"
          id="type"
          label="Type"
          placeholder="Select type"
          value={values.type}
          onChange={(e) => {
            setFieldValue("type", e);
          }}
          onBlur={handleBlur}
          options={[
            { value: "MST-1", label: "MST-1" },
            { value: "MST-2", label: "MST-2" },
          ]}
          errors={errors.type}
          touched={touched.type}
        />
        <UploadDocument
          label="Upload Paper"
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
          {isEditMode ? "Update Paper" : "Add Paper"}
        </Button>
      </form>
    </div>
  );
};

export default PaperForm;
