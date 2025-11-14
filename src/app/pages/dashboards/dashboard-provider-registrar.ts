import { Provider } from "@angular/core";
import { DashboardService } from "./services/Dashboard.service";
import { DASHBOARD_SERVICE } from "./services/IDashboard.service";
import { USER_SERVICE } from "../settings/user-management/services/user.interface";
import { UserService } from "../settings/user-management/services/user.service";

export const ProviderList: Provider[] = [
  {
    provide: DASHBOARD_SERVICE,
    useClass: DashboardService,
  },
  {
    provide: USER_SERVICE,
    useClass: UserService
  }
];
