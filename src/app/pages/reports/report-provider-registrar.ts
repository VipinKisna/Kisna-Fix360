import { Provider } from "@angular/core";
import { SweetAlertService } from "src/app/shared/ui/services/sweet-alert.service";
import { AuthenticationService } from "src/app/account/auth/services/auth.service";
import { Auth_SERVICE } from "src/app/account/auth/services/auth.interface";
import { USER_SERVICE } from "../settings/user-management/services/user.interface";
import { UserService } from "../settings/user-management/services/user.service";
import { PROBLEM_DEPT_SERVICE } from "../problem-dept-mapping/services/problem-dept.interface";
import { ProblemDeptService } from "../problem-dept-mapping/services/problem-dept.service";
import { REPORT_SERVICE } from "./services/report.interface";
import { ReportService } from "./services/report.service";
import { PERMISSIONS_SERVICE } from "src/app/shared/common/permissions/user-permissions.interface";
import { UserPermissionsService } from "src/app/shared/common/permissions/user-permissions.service";

export const ProviderList: Provider[] =
  [
    SweetAlertService,
    {
      provide: USER_SERVICE,
      useClass: UserService
    },
    {
      provide: PROBLEM_DEPT_SERVICE,
      useClass: ProblemDeptService
    },
    {
      provide: Auth_SERVICE,
      useClass: AuthenticationService,
    },
    {
      provide: REPORT_SERVICE,
      useClass: ReportService,
    },
    {
      provide: PERMISSIONS_SERVICE,
      useClass: UserPermissionsService,
    }
  ];
