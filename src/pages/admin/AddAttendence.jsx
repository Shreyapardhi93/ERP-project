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

  const [createAttendance, { isLoading: creating }] = useCreateAttendanceMutation();
  const [updateAttendance, { isLoading: updating }] = useUpdateAttendanceMutation();
  const { data: attendanceData, isFetching } = useGetAttendanceByIdQuery(attendanceId, { skip: !attendanceId });

  const semesters = useSemester();
  const branches = useBranch();
  const subjectsList = useSubject();

  const isEditMode = Boolean(attendanceId);
  const isLoading = creating || updating || isFetching;

  const { search, filter, sort, page } = useUserParams();
  const filterObject = { ...filter, role: "student" };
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

  const validationSchema = Yup.object({
    branch: Yup.string().required("Branch is required"),
    semester: Yup.string().required("Semester is required"),
    subjects: Yup.array().of(Yup.string().required("Subject is required")),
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
      subjects: [""],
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

  useEffect(() => {
    if (isEditMode && attendanceData?.data) {
      setValues({
        semester: attendanceData.data.semester || "",
        branch: attendanceData.data.branch || "",
        subjects: attendanceData.data.subjects || [""],
        isLab: attendanceData.data.isLab || false,
      });
    }
  }, [attendanceData, isEditMode]);

  return (
    <div className="container mx-auto p-5 max-w-md">
      <h2 className="text-xl font-semibold mb-6">{isEditMode ? "Edit Attendance" : "Add Attendance"}</h2>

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

        {/* Subjects Dynamic Fields */}
        <div>
          <label className="block mb-2 font-medium">Subjects</label>
          {values.subjects.map((subject, index) => (
            <div key={index} className="flex items-center space-x-2 mb-2">
              <Dropdown
                name={`subjects.${index}`}
                value={subject}
                onChange={(e) => setFieldValue(`subjects.${index}`, e)}
                options={subjectsList}
                placeholder="Select subject"
                errors={errors?.subjects?.[index]}
                touched={touched?.subjects?.[index]}
              />
              <Button
                type="button"
                className="bg-red-500 text-white"
                onClick={() => {
                  const newSubjects = values.subjects.filter((_, i) => i !== index);
                  setFieldValue("subjects", newSubjects);
                }}
              >
                Remove
              </Button>
            </div>
          ))}
          <Button
            type="button"
            className="bg-green-600 text-white"
            onClick={() => setFieldValue("subjects", [...values.subjects, ""])}
          >
            + Add Subject
          </Button>
        </div>

        {/* Students List From API */}
        <div className="mt-6">
          <label className="block mb-2 font-medium">Students</label>
          {userLoading ? (
            <p>Loading students...</p>
          ) : (
            <div className="space-y-2">
              {users.map((user) => (
                <div
                  key={user.userId}
                  className={`border p-3 rounded shadow-sm flex items-center justify-between cursor-pointer ${isStudentSelected(user.userId) ? "bg-green-100" : ""}`}
                  onClick={() => handleStudentToggle(user.userId)}
                >
                  <div>
                    <span className="block font-medium">{user.name}</span>
                    <span className="text-gray-500 text-sm">{user.email}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isStudentSelected(user.userId)}
                    readOnly
                    className="w-5 h-5"
                  />
                </div>
              ))}
            </div>
          )}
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

        <Button type="submit" className="w-full bg-blue-600 text-white py-2" loading={isLoading}>
          {isEditMode ? "Update Attendance" : "Add Attendance"}
        </Button>
      </form>
    </div>
  );
};

export default AttendanceForm;
