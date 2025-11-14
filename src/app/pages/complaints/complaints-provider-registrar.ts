import { Provider } from "@angular/core";
import { COMPLAINT_SERVICE } from "./services/complaints.interface";
import { ComplaintService } from "./services/complaints.service";
import { PERMISSIONS_SERVICE } from "src/app/shared/common/permissions/user-permissions.interface";
import { UserPermissionsService } from "src/app/shared/common/permissions/user-permissions.service";

export const ProviderList: Provider[] = [
  {
    provide: COMPLAINT_SERVICE,
    useClass: ComplaintService,
  },
  {
    provide: PERMISSIONS_SERVICE,
    useClass: UserPermissionsService,
  }
];
