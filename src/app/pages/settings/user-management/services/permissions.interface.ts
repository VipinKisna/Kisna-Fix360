import { Observable } from "rxjs";
import { InjectionToken } from "@angular/core";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { UserRolePermissionUpdateModel } from "../models/user-role-permission-update.model";
import { UserRolePermissionModel } from "../models/user-role-permission.model";

export const USER_ROLE_PERMISSION_SERVICE = new InjectionToken("user role permission service");

export interface PermissionsInterface {

  getUserRolePermissions(roleId: any): Observable<BaseResponseModel<UserRolePermissionModel>>

  updateUserRolePermissions(model: UserRolePermissionUpdateModel): Observable<BaseResponseModel<UserRolePermissionUpdateModel>>;
}
