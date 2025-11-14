import { Provider } from "@angular/core";
import { HTTP_SERVICE } from "./shared/common/http.interface";
import { HttpService } from "./shared/common/http.service";
import { SweetAlertService } from "./shared/ui/services/sweet-alert.service";
import { USER_AUTHENTICATION_SERVICE } from "./core/services/user-auth.interface";
import { UserAuthService } from "./core/services/user-auth.service";
import { HTTP_INTERCEPTORS } from "@angular/common/http";
import { ErrorInterceptor } from "./core/helpers/error.interceptor";
import { JwtInterceptor } from "./core/helpers/jwt.interceptor";

export const ProviderList: Provider[] = [
  SweetAlertService,
  {
    provide: HTTP_SERVICE,
    useClass: HttpService,
  },
  {
    provide: USER_AUTHENTICATION_SERVICE,
    useClass: UserAuthService,
  },
  {
    provide: HTTP_INTERCEPTORS,
    useClass: ErrorInterceptor,
    multi: true,
  },
  {
    provide: HTTP_INTERCEPTORS,
    useClass: JwtInterceptor,
    multi: true
  },
];
