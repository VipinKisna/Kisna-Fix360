import { Provider } from "@angular/core";
import { HttpService } from "src/app/shared/common/http.service";
import { HTTP_SERVICE } from "src/app/shared/common/http.interface";
import { COMPLAINT_TYPE_SERVICE } from "./services/complaint-type.interface";
import { ComplaintTypeService } from "./services/complaint-type.service";
import { UserPermissionsService } from "src/app/shared/common/permissions/user-permissions.service";
import { PERMISSIONS_SERVICE } from "src/app/shared/common/permissions/user-permissions.interface";

export const ProviderList: Provider[] = [
  {
    provide: HTTP_SERVICE,
    useClass: HttpService,
  },
  {
    provide: COMPLAINT_TYPE_SERVICE,
    useClass: ComplaintTypeService,
  },
  {
    provide: PERMISSIONS_SERVICE,
    useClass: UserPermissionsService,
  }
];
