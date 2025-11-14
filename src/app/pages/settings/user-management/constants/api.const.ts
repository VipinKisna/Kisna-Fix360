export const API = {
  GET_ALL_USERS: "Api/v1/User/List",
  GET_USER_ROLE: "Api/v1/UserRole/GetUserRoleList",
  DELETE_USER_ROLE: "Api/v1/UserRole/DeleteUserRole",
  GET_USER_ROLE_BY_ID: "Api/v1/UserRole/GetUserRoleDetails",
  CREATE_USER_ROLE: "Api/v1/UserRole/CreateUserRole",
  UPDATE_USER_ROLE: "Api/v1/UserRole/UpdateUserRole",

  GET_DEPARTMENTS: "Api/v1/Department/GetAvailableDepartments",
  GET_SUPERVISORS: "Api/v1/User/GetAvailableSupervisors",

  GET_STORE_LIST: "Api/v1/Store/GetUserStoreList",
  GET_SELECT_AOM: "Api/v1/UserRole/GetAvailableAOMSelectList",
  
  CREATE_USER: "Api/v1/User/Create",
  UPDATE_USER: "Api/v1/User/Update",
  GET_USER_ROLE_DROPDOWN_LIST: "api/v1/UserRole/GetUserRolesSelectList",
  GET_USER_DETAILS_BY_ID: "Api/v1/User/GetUser",
  DELETE_USER_BYID: "Api/v1/User/Delete",
  GET_USER_DETAILS_BY_CODE: "Api/v1/User/GetUserByCode",
  EXPORT_USERS: "Api/v1/User/ExportToExcel",

  CREATE_RELEASE_VERSION: "api/v1/Common/Create",
  GET_RELEASE_VERSION: "api/v1/Common/GetAllReleaseNotes",

  GET_PERMISSION_BY_ROLE_ID: "Api/v1/UserRole/GetUserRolePermissionList",
  UPDATE_USER_ROLE_PERMISSION: "Api/v1/UserRole/CreateUserRolePermissionMapping"
}
