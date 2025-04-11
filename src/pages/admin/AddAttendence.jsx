import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/common/components/ui/button";
import {
  useCreateAttendanceMutation,
  useUpdateAttendanceMutation,
  useGetAttendanceByIdQuery,
} from "../../features/attendance/api/attendanceApi";
import { useNavigate, useParams } from "react-router-dom";
import Dropdown from "@/common/components/core/Dropdown";
import { useSemester } from "../../features/semester/hooks/useSemester";
import { useBranch } from "../../features/branch/hooks/useBranch";
import UploadDocument from "../../common/components/core/UploadDocument";
import { useSubject } from "../../features/subject/hooks/useSubject";
import TextInput from "@/common/components/core/TextInput";

const AttendanceForm = () => {
  const { attendanceId } = useParams();
  const navigate = useNavigate();

  const [createAttendance, { isLoading: creating }] =
    useCreateAttendanceMutation();
  const [updateAttendance, { isLoading: updating }] =
    useUpdateAttendanceMutation();
  const { data: attendanceData, isFetching } = useGetAttendanceByIdQuery(
    attendanceId,
    {
      skip: !attendanceId,
    }
  );

  const semesters = useSemester();
  const branches = useBranch();
  const subject = useSubject();

  const isEditMode = Boolean(attendanceId);
  const isLoading = creating || updating || isFetching;

  const validationSchema = Yup.object({
    name: Yup.string().required("Attendance name is required"),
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
      branch: "",
      subject: "",
      totalStudents: "",
      totalPresent: "",
      totalAbsent: "",
      totalLeave: "",
    },
    onSubmit: async (values) => {
      try {
        let response;

        if (isEditMode) {
          response = await updateAttendance(values);
        } else {
          response = await createAttendance(values);
        }

        const { success } = response.data;
        if (success) {
          resetForm();
          navigate("/dashboard/attendence");
        }
      } catch (error) {
        console.error("Failed to save attendance:", error);
      }
    },
  });

  // Prefill form in edit mode
  useEffect(() => {
    if (isEditMode && attendanceData?.data) {
      setValues({
        name: attendanceData.data.name || "",
        key: attendanceData.data.key || "",
      });
    }
  }, [attendanceData, isEditMode]);

  useEffect(() => {
    const present = parseInt(values.totalPresent) || 0;
    const absent = parseInt(values.totalAbsent) || 0;
    const leave = parseInt(values.totalLeave) || 0;
    const total = present + absent + leave;

    setFieldValue("totalStudents", total.toString());
  }, [values.totalPresent, values.totalAbsent, values.totalLeave]);

  return (
    <div className="container mx-auto p-5 max-w-md">
      <h2 className="text-xl font-semibold mb-6">
        {isEditMode ? "Edit Attendance" : "Add Attendance"}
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

        <TextInput
          name="totalStudents"
          id="totalStudents"
          label="Total Students"
          placeholder="Enter total students"
          value={values.totalStudents}
          readOnly={true}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors.totalStudents}
          touched={touched.totalStudents}
        />
        <TextInput
          name="totalPresent"
          id="totalPresent"
          label="Total Present"
          placeholder="Enter total present"
          value={values.totalPresent}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors.totalPresent}
          touched={touched.totalPresent}
        />
        <TextInput
          name="totalAbsent"
          id="totalAbsent"
          label="Total Absent"
          placeholder="Enter total absent"
          value={values.totalAbsent}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors.totalAbsent}
          touched={touched.totalAbsent}
        />
        <TextInput
          name="totalLeave"
          id="totalLeave"
          label="Total Leave"
          placeholder="Enter total leave"
          value={values.totalLeave}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors.totalLeave}
          touched={touched.totalLeave}
        />

        <Button
          type="submit"
          className="w-full bg-blue-600 text-white py-2"
          loading={isLoading}
        >
          {isEditMode ? "Update Attendance" : "Add Attendance"}
        </Button>
      </form>
    </div>
  );
};

export default AttendanceForm;
