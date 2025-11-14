import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
  //ANALYTICS
  {
    id: 1,
    label: "ANALYTICS",
    isTitle: true,
    systemNameList: ["DashboardRead"],
  },
  {
    id: 2,
    label: "Dashboard",
    icon: "bx-home-circle",
    link: "/dashboards",
    systemNameList: ["DashboardRead"],
  },
  //Support
  {
    id: 3,
    label: "Support",
    isTitle: true,
    systemNameList: ["ComplaintTypeRead", "DeptProbRead", "ComplaintRead"],
  },
  {
    id: 4,
    label: "Complaint Type",
    icon: "bx bx-edit-alt",
    link: "/complaint-type",
    systemNameList: ["ComplaintTypeRead"],
  },
  {
    id: 6,
    label: "Escalation Matrix",
    icon: "bx bx-group",
    link: "/department-problem",
    systemNameList: ["DeptProbRead"],
  },
  {
    id: 5,
    label: "Complaints",
    icon: "bx bx-file",
    link: "/complaints",
    systemNameList: ["ComplaintRead"],
  },

  //MANAGEMENT
  {
    id: 7,
    label: "MANAGEMENT",
    isTitle: true,
    systemNameList: ["Userread"],
  },
  {
    id: 8,
    label: "Users",
    icon: "bx bx-user-plus",
    link: "/user-management/users",
    systemNameList: ["Userread"],
  },
  {
    id: 9,
    label: "User Roles",
    icon: "bx bx-user",
    link: "/user-management/user-role",
    systemNameList: ["UserRoleRead"],
  },
  {
    id: 9,
    label: "Reports",
    icon: "bx bx-bar-chart",
    link: "/reports",
    systemNameList: ["ReportRead"],
  },
  {
    id: 10,
    label: "MOM",
    icon: "bx bx-task",
    link: "/mom",
    systemNameList: ["MOMRead"],
  }
];
