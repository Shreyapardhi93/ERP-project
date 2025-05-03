import React, { useMemo } from "react";
import { TableCell, TableRow } from "@/common/components/ui/table";
import { useNavigate } from "react-router-dom";
import Action from "@/common/components/Action";
import Tables from "@/common/components/core/Table";
import formateDate from "@/common/hooks/formateDate";
import { PencilIcon, Trash, Download } from "lucide-react";
import Status from "@/common/components/Status";
import { useDeleteMonitoringMutation } from "../api/monitoringApi";

function MonitoringTable({ monitorings, isLoading }) {
  const [deleteMonitoring] = useDeleteMonitoringMutation();
  const navigate = useNavigate();
  // Table headers
  const tableHeaders = useMemo(
    () => [
      { name: "Serial No.", id: "serial" },
      // { name: "Branch", id: "branch" },
      // { name: "Semester", id: "semester" },
      { name: "Subject", id: "subject" },
      { name: "facultyDetails", id: "facultyDetails" },
      { name: "Assignments", id: "Assignments" },
      { name: "Practicals", id: "Practicals" },
      { name: "Units Covered", id: "Units Covered" },
      { name: "Classes Lab", id: "Classes Lab" },
      { name: "Classes Theory", id: "Classes Theory" },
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
      onClick: (file) => {
        navigate(`/dashboard/monitoring/edit/${file?.monitoringId}`);
      },
      className: "text-gray-500 hover:text-green-700",
    },
    {
      label: "Delete",
      icon: <Trash />,
      onClick: (file) => {
        deleteMonitoring(file?.monitoringId);
      },
      className: "text-red-500 hover:text-red-700",
    },
    {
      label: "Download",
      icon: <Download />,
      onClick: (file) => {
        if (file?.url) {
          window.open(file?.url, "_blank");
        }
      },
      className: "text-red-500 hover:text-red-700",
    },
  ];

  // Table row component
  const tableRow = ({ row, index }) => (
    <TableRow hover role="checkbox" tabIndex={-1} key={row?.courseId}>
      <TableCell>{index + 1}</TableCell>
      {/* <TableCell>{row?.branchDetails?.name}</TableCell>
      <TableCell>{row?.semesterDetails?.name}</TableCell> */}
      <TableCell>{row?.subjectDetails?.name}</TableCell>
      <TableCell>{row?.facultyDetails?.name}</TableCell>
      <TableCell>{row?.noOfAssignmentsTutorials}</TableCell>
      <TableCell>{row?.noOfPracticalsConducted}</TableCell>
      <TableCell>{row?.totalUnitsCovered}</TableCell>
      <TableCell>{row?.noOfClassesHeldLab}</TableCell>
      <TableCell>{row?.noOfClassesHeldTheory}</TableCell>
      <TableCell>{formateDate(row?.createdAt)}</TableCell>
      <TableCell>
        <Action actions={actions} id={row} />
      </TableCell>
    </TableRow>
  );

  return (
    <Tables
      extra={{
        rows: monitorings,
        columns: tableHeaders,
        RowComponent: tableRow,
        isLoading,
      }}
    />
  );
}

export default MonitoringTable;
