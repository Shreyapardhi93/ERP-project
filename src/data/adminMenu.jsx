import {
  // Album,
  // Bell,
  // BrainCog,
  // Car,
  // ChartNoAxesCombined,
  // FileIcon,
  // GalleryVerticalEnd,
  // History,
  Home,
 
  
  Split,
  NotepadText,
  School,
  BookOpenCheck ,
  FileText ,
  FlaskConical ,
  Users ,
  UserPlus ,
 
  CalendarSync 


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
    icon: <Split size={24} />,
  },
  {
    id: 3,
    label: "Subject Managment",
    path: "/dashboard/subject",
    icon: <NotepadText size={24} />,
  },
  {
    id: 10,
    label: "Semester Managment",
    path: "/dashboard/semester",
    icon: <School  size={24} />,
  },
  {
    id: 4,
    label: "Result Managment",
    path: "/dashboard/result",
    icon: <BookOpenCheck  size={24} />,
  },
  {
    id: 12,
    label: "Paper Managment",
    path: "/dashboard/paper",
    icon: <FileText  size={24} />,
  },
  {
    id: 12,
    label: "Manual Managment",
    path: "/dashboard/manual",
    icon: <FlaskConical  size={24} />,
  },
  {
    id: 13,
    label: "Attendence Managment",
    path: "/dashboard/attendence",
    icon: <CalendarSync   size={24} />,
  },
  {
    id: 6,
    label: "Users",
    path: "/dashboard/users",
    icon: <UserPlus  size={24} />,
  },
  // {
  //   id: 7,
  //   label: "Manage Data",
  //   path: "/dashboard/manage-data",
  //   icon: <DatabaseBackup  size={24} />,
  // },
];

export default adminMenu;
