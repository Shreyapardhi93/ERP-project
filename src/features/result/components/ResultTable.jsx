import React, { useMemo } from "react";
import { TableCell, TableRow } from "@/common/components/ui/table";
import { useNavigate } from "react-router-dom";
import Action from "@/common/components/Action";
import Tables from "@/common/components/core/Table";
import { PencilIcon, Trash } from "lucide-react";
import { useDeleteResultMutation } from "../api/resultApi"; // Update to your actual API
import { useSubjectKey } from "../../subject/hooks/useSubject";

function ResultTable({ results, isLoading }) {
  const subjects = useSubjectKey(); // [{ label: "CS-101", value: "CS-101" }, ...]
  const [deleteResult] = useDeleteResultMutation();
  const navigate = useNavigate();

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
        navigate(`/dashboard/result/edit/${studentId}`);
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

  const tableRow = ({ row }) => {
    const subjectMarks = {};

    row.result?.forEach((item) => {
      const [key, value] = Object.entries(item)[0];
      subjectMarks[key] = value;
    });

    return (
      <TableRow hover role="checkbox" tabIndex={-1} key={row?.studentId}>
        <TableCell>{row?.name}</TableCell>
        {subjects?.map((sub) => (
          <TableCell key={sub.value}>
            {subjectMarks[sub.value] ?? "-"}
          </TableCell>
        ))}
        <TableCell>
          <Action actions={actions} id={row?.studentId} />
        </TableCell>
      </TableRow>
    );
  };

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
