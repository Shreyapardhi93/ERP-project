import React, { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/common/components/ui/dialog";
import { useFormik } from "formik";
import { Button } from "@/common/components/ui/button";
import Dropdown from "@/common/components/core/Dropdown";
import { setFilter } from "../slice/resultSlice";
import { useDispatch, useSelector } from "react-redux";
import { useBranch } from "../../branch/hooks/useBranch";
import { useSemester } from "../../semester/hooks/useSemester";
import { useStudent } from "../../auth/hooks/useStudent";

function Filter({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state?.subject.filter);

  const { values, errors, touched, handleBlur, handleSubmit, setFieldValue } =
    useFormik({
      initialValues: {
        semester: "",
        branch: "",
        studentId: "",
      },
      onSubmit: (values) => {
        try {
          const filter = {};
          if (values.semester) {
            filter.semester = values.semester;
          }
          if (values.branch) {
            filter.branch = values.branch;
          }
          if (values.studentId) {
            filter.studentId = values.studentId;
          }

          dispatch(setFilter(filter));
          onClose();
        } catch (error) {
          console.error("Filter failed:", error);
        }
      },
    });

  const branches = useBranch();
  const semesters = useSemester();

  const filterObj = {
    role: "student",
  };

  if (values.branch) {
    filterObj.branch = values.branch;
  }
  if (values.semester) {
    filterObj.semester = values.semester;
  }

  const students = useStudent(filterObj);

  const resetFilter = () => {
    dispatch(setFilter({}));
  };

  useEffect(() => {
    setFieldValue("client", filter?.client);
  }, [filter]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Apply Filters</DialogTitle>
          <DialogDescription>
            Set filters to refine your search.
          </DialogDescription>
        </DialogHeader>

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

        <Button
          type="submit"
          className="w-full bg-blue-600 text-white py-2"
          onClick={handleSubmit}
          //   loading={isLoading}
        >
          Apply Filter
        </Button>
        <Button
          type="submit"
          variant="outline"
          onClick={resetFilter}
          //   loading={isLoading}
        >
          Reset Filter
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default Filter;
