import { Provider } from "@angular/core";
import { SweetAlertService } from "src/app/shared/ui/services/sweet-alert.service";

import { AuthenticationService } from "src/app/account/auth/services/auth.service";
import { Auth_SERVICE } from "src/app/account/auth/services/auth.interface";
import { PROBLEM_DEPT_SERVICE } from "src/app/pages/problem-dept-mapping/services/problem-dept.interface";
import { ProblemDeptService } from "src/app/pages/problem-dept-mapping/services/problem-dept.service";
import { MOM_SERVICE } from "./services/mom.interface";
import { MomService } from "./services/mom.service";
import { USER_SERVICE } from "../settings/user-management/services/user.interface";
import { UserService } from "../settings/user-management/services/user.service";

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
      provide: MOM_SERVICE,
      useClass: MomService,
    },
    {
      provide: Auth_SERVICE,
      useClass: AuthenticationService,
    },
  ];
