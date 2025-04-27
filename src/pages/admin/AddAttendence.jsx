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
import { useSubject } from "../../features/subject/hooks/useSubject";
import TextInput from "@/common/components/core/TextInput";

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

  const validationSchema = Yup.object({
    branch: Yup.string().required("Branch is required"),
    semester: Yup.string().required("Semester is required"),
    subjects: Yup.array().of(Yup.string().required("Subject is required")),
    students: Yup.array().of(
      Yup.object({
        totalPresent: Yup.number(),
        totalAbsent: Yup.number(),
        totalLeave: Yup.number(),
      })
    ),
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
      students: [{ totalPresent: "", totalAbsent: "", totalLeave: "" }],
      isLab: false,
    },
    validationSchema,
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

  useEffect(() => {
    if (isEditMode && attendanceData?.data) {
      setValues({
        semester: attendanceData.data.semester || "",
        branch: attendanceData.data.branch || "",
        subjects: attendanceData.data.subjects || [""],
        students: attendanceData.data.students || [{ totalPresent: "", totalAbsent: "", totalLeave: "" }],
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

        {/* Students Dynamic Fields */}
        <div>
          <label className="block mb-2 font-medium mt-6">Students</label>
          {values.students.map((student, index) => (
            <div key={index} className="space-y-2 mb-4 border p-3 rounded">
              <TextInput
                name={`students.${index}.totalPresent`}
                label="Total Present"
                value={student.totalPresent}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <TextInput
                name={`students.${index}.totalAbsent`}
                label="Total Absent"
                value={student.totalAbsent}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <TextInput
                name={`students.${index}.totalLeave`}
                label="Total Leave"
                value={student.totalLeave}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <Button
                type="button"
                className="bg-red-500 text-white mt-2"
                onClick={() => {
                  const newStudents = values.students.filter((_, i) => i !== index);
                  setFieldValue("students", newStudents);
                }}
              >
                Remove Student
              </Button>
            </div>
          ))}
          <Button
            type="button"
            className="bg-green-600 text-white"
            onClick={() =>
              setFieldValue("students", [...values.students, { totalPresent: "", totalAbsent: "", totalLeave: "" }])
            }
          >
            + Add Student
          </Button>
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
