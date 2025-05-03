import React, { useEffect, useState } from "react";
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
import { useSubject } from "../../features/subject/hooks/useSubject";
import TextInput from "@/common/components/core/TextInput";
import { useGetUsersQuery } from "../../features/auth/api/userApi";
import { useUserParams } from "../../features/auth/hooks/useUserParams";

const AttendanceForm = () => {
  const { attendanceId } = useParams();
  const navigate = useNavigate();

  const [createAttendance, { isLoading: creating }] =
    useCreateAttendanceMutation();
  const [updateAttendance, { isLoading: updating }] =
    useUpdateAttendanceMutation();
  const { data: attendanceData, isFetching } = useGetAttendanceByIdQuery(
    attendanceId,
    { skip: !attendanceId }
  );

  const validationSchema = Yup.object({
    branch: Yup.string().required("Branch is required"),
    semester: Yup.string().required("Semester is required"),
    subject: Yup.string().required("Subject is required"),
    isLab: Yup.boolean().required("IsLab is required"),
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
      isLab: false,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          students: selectedStudents, // sending selected student userIds
        };
        let response;
        if (isEditMode) {
          response = await updateAttendance(payload);
        } else {
          response = await createAttendance(payload);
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

  const branches = useBranch();
  const semesters = useSemester();

  const filterObj = {};
  if (values.semester) {
    filterObj.semester = values.semester;
  }
  if (values.branch) {
    filterObj.branch = values.branch;
  }

  const subjectsList = useSubject(filterObj);

  const isEditMode = Boolean(attendanceId);
  const isLoading = creating || updating || isFetching;

  const { search, filter, sort, page } = useUserParams();
  const filterObject = { ...filter, role: "student", ...filterObj };
  const { data: userData, isLoading: userLoading } = useGetUsersQuery({
    search,
    filter: filterObject,
    sort,
    page,
  });

  const users = userData?.data?.records || [];

  const [selectedStudents, setSelectedStudents] = useState([]);

  const handleStudentToggle = (userId) => {
    setSelectedStudents((prevSelected) =>
      prevSelected.includes(userId)
        ? prevSelected.filter((id) => id !== userId)
        : [...prevSelected, userId]
    );
  };

  const isStudentSelected = (userId) => selectedStudents.includes(userId);

  useEffect(() => {
    if (isEditMode && attendanceData?.data) {
      setValues({
        semester: attendanceData.data.semester || "",
        branch: attendanceData.data.branch || "",
        subjects: attendanceData.data.subjects,
        isLab: attendanceData.data.isLab || false,
      });
    }
  }, [attendanceData, isEditMode]);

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
          onChange={(e) => setFieldValue("branch", e)}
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
          onChange={(e) => setFieldValue("semester", e)}
          onBlur={handleBlur}
          options={semesters}
          errors={errors.semester}
          touched={touched.semester}
        />

        <Dropdown
          name={`subject`}
          value={values.subject}
          onChange={(e) => setFieldValue(`subject`, e)}
          options={subjectsList}
          placeholder="Select subject"
          errors={errors?.subject}
          touched={touched?.subject}
        />

        {/* Students List From API */}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {users.map((user) => (
            <div
              key={user.userId}
              className={`border rounded-lg p-3 shadow-sm flex flex-col items-center justify-center cursor-pointer text-center transition duration-200 ${
                isStudentSelected(user.userId)
                  ? "bg-green-200 border-green-500"
                  : "bg-white hover:bg-gray-100"
              }`}
              onClick={() => handleStudentToggle(user.userId)}
            >
              <input
                type="checkbox"
                checked={isStudentSelected(user.userId)}
                readOnly
                className="mb-2 w-4 h-4"
              />
              <span className="font-medium text-sm truncate w-full">
                {user.name}
              </span>
              <span className="text-xs text-gray-500 truncate w-full">
                {user.email}
              </span>
            </div>
          ))}
        </div>

        {/* Is Lab Field */}
        <div className="mt-6">
          <label className="block mb-2 font-medium">Is Lab?</label>
          <Dropdown
            name="isLab"
            id="isLab"
            value={values.isLab ? "true" : "false"}
            onChange={(e) => setFieldValue("isLab", e === "true")}
            options={[
              { label: "Yes", value: "true" },
              { label: "No", value: "false" },
            ]}
            placeholder="Select Lab Status"
            errors={errors.isLab}
            touched={touched.isLab}
          />
        </div>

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
