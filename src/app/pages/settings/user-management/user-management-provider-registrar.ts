import { Provider } from "@angular/core";
import { USER_SERVICE } from "./services/user.interface";
import { UserService } from "./services/user.service";
import { SweetAlertService } from "src/app/shared/ui/services/sweet-alert.service";
import { ProblemDeptService } from "../../problem-dept-mapping/services/problem-dept.service";
import { PROBLEM_DEPT_SERVICE } from "../../problem-dept-mapping/services/problem-dept.interface";
import { AuthenticationService } from "src/app/account/auth/services/auth.service";
import { Auth_SERVICE } from "src/app/account/auth/services/auth.interface";
import { USER_ROLE_PERMISSION_SERVICE } from "./services/permissions.interface";
import { PermissionsService } from "./services/permissions.service";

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
      provide: USER_ROLE_PERMISSION_SERVICE,
      useClass: PermissionsService
    }
  ];
