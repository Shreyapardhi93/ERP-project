import React, { useMemo } from "react";
import { TableCell, TableRow } from "@/common/components/ui/table";
import { useNavigate } from "react-router-dom";
import Action from "@/common/components/Action";
import Tables from "@/common/components/core/Table";
import formateDate from "@/common/hooks/formateDate";
import { PencilIcon, Trash, Download } from "lucide-react";
import Status from "@/common/components/Status";
import { useDeleteManualMutation } from "../api/manualApi";

function ManualTable({ manuals, isLoading }) {
  const [deleteManual] = useDeleteManualMutation();
  const navigate = useNavigate();
  // Table headers
  const tableHeaders = useMemo(
    () => [
      { name: "Serial No.", id: "serial" },
      { name: "Subject", id: "subject" },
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
      onClick: (data) => {
        navigate(`/dashboard/manual/edit/${data?.manualId}`);
      },
      className: "text-gray-500 hover:text-green-700",
    },
    {
      label: "Delete",
      icon: <Trash />,
      onClick: (data) => {
        deleteManual(data?.manualId);
      },
      className: "text-red-500 hover:text-red-700",
    },
    {
      label: "Download",
      icon: <Download />,
      onClick: (data) => {
        if (data?.file) {
          window.open(data?.file, "_blank");
        }
      },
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
      <TableCell>{formateDate(row?.createdAt)}</TableCell>
      <TableCell>
        <Action actions={actions} id={row} />
      </TableCell>
    </TableRow>
  );

  return (
    <Tables
      extra={{
        rows: manuals,
        columns: tableHeaders,
        RowComponent: tableRow,
        isLoading,
      }}
    />
  );
}

export default ManualTable;
