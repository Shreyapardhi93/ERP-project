import React, { useMemo } from "react";
import { TableCell, TableRow } from "@/common/components/ui/table";
import { useNavigate } from "react-router-dom";
import Action from "@/common/components/Action";
import Tables from "@/common/components/core/Table";
import formateDate from "@/common/hooks/formateDate";
import { PencilIcon, Trash } from "lucide-react";
import Status from "@/common/components/Status";
import { useDeleteAttendanceMutation } from "../api/attendanceApi";

function AttendanceTable({ attendences, isLoading }) {
  const [deleteAttendance] = useDeleteAttendanceMutation();
  const navigate = useNavigate();
  // Table headers
  const tableHeaders = useMemo(
    () => [
      { name: "Serial No.", id: "serial" },
      { name: "Subject", id: "subject" },
      { name: "Branch", id: "branch" },
      { name: "Semester", id: "semester" },
      { name: "Total", id: "total" },
      { name: "present", id: "present" },
      { name: "Absent", id: "absent" },
      { name: "Leave", id: "leave" },
      { name: "Created At", id: "createdAt" },
      { name: "Action", id: "action" },
    ],
    []
  );

  // Action configurations
  const actions = [
    {
      label: "Edit",
      icon: <PencilIcon />,
      onClick: (attendenceId) => {
        navigate(`/dashboard/attendence/edit/${attendenceId}`);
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

  // Table row component
  const tableRow = ({ row, index }) => (
    <TableRow hover role="checkbox" tabIndex={-1} key={row?.courseId}>
      <TableCell>{index + 1}</TableCell>
      <TableCell>{row?.subjectDetails?.name}</TableCell>
      <TableCell>{row?.branchDetails?.name}</TableCell>
      <TableCell>{row?.semesterDetails?.name}</TableCell>
      <TableCell>{row?.totalStudents}</TableCell>
      <TableCell>{row?.totalPresent}</TableCell>
      <TableCell>{row?.totalAbsent}</TableCell>
      <TableCell>{row?.totalLeave}</TableCell>
      <TableCell>{formateDate(row?.createdAt)}</TableCell>
      <TableCell>
        <Action actions={actions} id={row?.attendenceId} />
      </TableCell>
    </TableRow>
  );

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
