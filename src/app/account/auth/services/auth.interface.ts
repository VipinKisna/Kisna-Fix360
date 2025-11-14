import { InjectionToken } from "@angular/core";
import { Observable } from "rxjs";
import { User } from "src/app/core/models/auth.models";
import { BaseResponseModel } from "src/app/core/models/base-response.model";

export const Auth_SERVICE = new InjectionToken("auth service");

export interface AuthenticationInterface {

  //#region Properties

  IsUserLogin(): boolean;

  getCurrentuser(): User;

  getApiToken(): string;

  get currentUserValue(): User

  //#endregion

  //#region methods

  login(code: string, password: string): Observable<BaseResponseModel<User>>;

  logout();

  //#endregion
}
