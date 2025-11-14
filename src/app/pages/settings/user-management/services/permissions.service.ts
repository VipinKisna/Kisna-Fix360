import { API } from '../constants/api.const';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { HTTP_SERVICE, HttpInterface } from 'src/app/shared/common/http.interface';
import { PermissionsInterface } from './permissions.interface';
import { BaseResponseModel } from 'src/app/core/models/base-response.model';
import { UserRolePermissionUpdateModel } from '../models/user-role-permission-update.model';
import { UserRolePermissionModel } from '../models/user-role-permission.model';

@Injectable()
export class PermissionsService implements PermissionsInterface {

  constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) {
  }

  getUserRolePermissions(roleId: number): Observable<BaseResponseModel<UserRolePermissionModel>> {
    let params = new HttpParams().set('userRoleId', roleId);
    return this._httpService.get<BaseResponseModel<UserRolePermissionModel>>(API.GET_PERMISSION_BY_ROLE_ID, params);
  }

  updateUserRolePermissions(model: UserRolePermissionUpdateModel): Observable<BaseResponseModel<UserRolePermissionUpdateModel>> {
    return this._httpService.post<BaseResponseModel<UserRolePermissionModel>>(API.UPDATE_USER_ROLE_PERMISSION, model);
  }

}
