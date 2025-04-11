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
import { setFilter } from "../slice/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { useBranch } from "../../branch/hooks/useBranch";
import { useSemester } from "../../semester/hooks/useSemester";

function Filter({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state?.subject.filter);

  const semesters = useSemester();
  const branches = useBranch();

  const { values, errors, touched, handleBlur, handleSubmit, setFieldValue } =
    useFormik({
      initialValues: {
        semester: "",
        branch: "",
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
          dispatch(setFilter(filter));
          onClose();
        } catch (error) {
          console.error("Filter failed:", error);
        }
      },
    });

  const resetFilter = () => {
    dispatch(setFilter({}));
  };

  useEffect(() => {
    setFieldValue("branch", filter?.branch);
    setFieldValue("semester", values?.semester);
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
