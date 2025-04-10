import React, { useMemo } from "react";
import { TableCell, TableRow } from "@/common/components/ui/table";
import { useNavigate } from "react-router-dom";
import Action from "@/common/components/Action";
import Tables from "@/common/components/core/Table";
import formateDate from "@/common/hooks/formateDate";
import { PencilIcon, Trash } from "lucide-react";
import Status from "@/common/components/Status";
import { useDeleteResultMutation } from "../api/resultApi";

function ResultTable({ results, isLoading }) {
  const [deleteResult] = useDeleteResultMutation();
  const navigate = useNavigate();
  // Table headers
  const tableHeaders = useMemo(
    () => [
      { name: "Serial No.", id: "serial" },
      { name: "Student Name", id: "name" },
      { name: "Marks", id: "marks" },
      { name: "Branch", id: "branch" },
      { name: "Semester", id: "semester" },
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
      onClick: (resultId) => {
        navigate(`/dashboard/result/edit/${resultId}`);
      },
      className: "text-gray-500 hover:text-green-700",
    },
    {
      label: "Delete",
      icon: <Trash />,
      onClick: deleteResult,
      className: "text-red-500 hover:text-red-700",
    },
  ];

  // Table row component
  const tableRow = ({ row, index }) => (
    <TableRow hover role="checkbox" tabIndex={-1} key={row?.courseId}>
      <TableCell>{index + 1}</TableCell>
      <TableCell>{row?.userDetails?.name}</TableCell>
      <TableCell>{row?.marksObtained}</TableCell>
      <TableCell>{row?.branchDetails?.name}</TableCell>
      <TableCell>{row?.semesterDetails?.name}</TableCell>
      <TableCell>{formateDate(row?.createdAt)}</TableCell>
      <TableCell>
        <Action actions={actions} id={row?.resultId} />
      </TableCell>
    </TableRow>
  );

  return (
    <Tables
      extra={{
        rows: results,
        columns: tableHeaders,
        RowComponent: tableRow,
        isLoading,
      }}
    />
  );
}

export default ResultTable;
