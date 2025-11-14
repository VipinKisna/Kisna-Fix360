import { Provider } from "@angular/core";
import { HttpService } from "src/app/shared/common/http.service";
import { HTTP_SERVICE } from "src/app/shared/common/http.interface";
import { PROBLEM_DEPT_SERVICE } from "./services/problem-dept.interface";
import { ProblemDeptService } from "./services/problem-dept.service";
import { UserPermissionsService } from "src/app/shared/common/permissions/user-permissions.service";
import { PERMISSIONS_SERVICE } from "src/app/shared/common/permissions/user-permissions.interface";

export const ProviderList: Provider[] = [
  {
    provide: HTTP_SERVICE,
    useClass: HttpService,
  },
  {
    provide: PROBLEM_DEPT_SERVICE,
    useClass: ProblemDeptService,
  },
  {
    provide: PERMISSIONS_SERVICE,
    useClass: UserPermissionsService,
  }
];
