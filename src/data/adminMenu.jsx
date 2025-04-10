import {
  Album,
  Bell,
  BrainCog,
  Car,
  ChartNoAxesCombined,
  FileIcon,
  GalleryVerticalEnd,
  History,
  Home,
  MonitorCog,
  Phone,
  StoreIcon,
  Users,
} from "lucide-react";

const adminMenu = [
  {
    id: 1,
    label: "Dashboard",
    path: "/dashboard/",
    icon: <Home size={24} />,
  },
  {
    id: 2,
    label: "Branch Managment",
    path: "/dashboard/branch",
    icon: <StoreIcon size={24} />,
  },
  {
    id: 3,
    label: "Subject Managment",
    path: "/dashboard/subject",
    icon: <Car size={24} />,
  },
  {
    id: 10,
    label: "Semester Managment",
    path: "/dashboard/semester",
    icon: <FileIcon size={24} />,
  },
  {
    id: 4,
    label: "Result Managment",
    path: "/dashboard/result",
    icon: <Phone size={24} />,
  },
  {
    id: 12,
    label: "Paper Managment",
    path: "/dashboard/paper",
    icon: <ChartNoAxesCombined size={24} />,
  },
  {
    id: 12,
    label: "Manual Managment",
    path: "/dashboard/manual",
    icon: <ChartNoAxesCombined size={24} />,
  },
  {
    id: 13,
    label: "Attendence Managment",
    path: "/dashboard/attendence",
    icon: <ChartNoAxesCombined size={24} />,
  },
  {
    id: 6,
    label: "Users",
    path: "/dashboard/users",
    icon: <Users size={24} />,
  },
  {
    id: 7,
    label: "Manage Data",
    path: "/dashboard/manage-data",
    icon: <History size={24} />,
  },
];

export default adminMenu;
