import { Inject, Injectable } from "@angular/core";
import { Auth_SERVICE, AuthenticationInterface } from "src/app/account/auth/services/auth.interface";
import { UserPermissionsInterface } from "./user-permissions.interface";

@Injectable({
  providedIn: "root",
})
export class UserPermissionsService implements UserPermissionsInterface {
  constructor(
    @Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface
  ) { }

  getUserPermissions() {
    let permission = this.authenticationService.getCurrentuser();
    return permission.UserPermissions ?? [];
  }
}
