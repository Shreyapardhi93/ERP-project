import React, { useMemo } from "react";
import { TableCell, TableRow } from "@/common/components/ui/table";
import { useNavigate } from "react-router-dom";
import Action from "@/common/components/Action";
import Tables from "@/common/components/core/Table";
import { PencilIcon, Trash } from "lucide-react";
import { useDeleteAttendanceMutation } from "../api/attendanceApi";
import { useSubjectKey } from "../../subject/hooks/useSubject";

function AttendanceTable({ attendences, isLoading }) {
  const subjects = useSubjectKey(); // [{ label: "CS-101", value: "CS-101" }, ...]
  const [deleteAttendance] = useDeleteAttendanceMutation();
  const navigate = useNavigate();

  // Memoized table headers with subjects first
  const tableHeaders = useMemo(() => {
    const subjectHeaders =
      subjects?.map((sub) => ({
        name: sub.value,
        id: sub.value,
      })) || [];

    return [
      { name: "Student Name", id: "name" },
      ...subjectHeaders,

      { name: "Action", id: "action" },
    ];
  }, [subjects]);

  const actions = [
    {
      label: "Edit",
      icon: <PencilIcon />,
      onClick: (studentId) => {
        navigate(`/dashboard/attendence/edit/${studentId}`);
      },
      className: "text-gray-500 hover:text-green-700",
    },
    {
      label: "Delete",
      icon: <Trash />,
      onClick: deleteAttendance,
      className: "text-red-500 hover:text-red-700",
    },
  ];

  // Render each row
  const tableRow = ({ row }) => {
    const subjectAttendance = {};

    // Build a lookup of subject -> value from attendance array
    row.attendance?.forEach((item) => {
      const [key, value] = Object.entries(item)[0];
      subjectAttendance[key] = value;
    });

    return (
      <TableRow hover role="checkbox" tabIndex={-1} key={row?.studentId}>
        <TableCell>{row?.name}</TableCell>
        {/* Subject-wise attendance */}
        {subjects?.map((sub) => (
          <TableCell key={sub.value}>
            {subjectAttendance[sub.value] ?? "-"}
          </TableCell>
        ))}

        {/* Student name and actions */}

        <TableCell>
          <Action actions={actions} id={row?.studentId} />
        </TableCell>
      </TableRow>
    );
  };

  return (
    <Tables
      extra={{
        rows: attendences,
        columns: tableHeaders,
        RowComponent: tableRow,
        isLoading,
      }}
    />
  );
}

export default AttendanceTable;
