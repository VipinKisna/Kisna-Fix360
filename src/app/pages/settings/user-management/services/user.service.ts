import { HttpParams } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API } from '../constants/api.const';
import { UserInterface } from './user.interface';
import { BaseResponseModel } from 'src/app/core/models/base-response.model';
import { DataTableModel } from 'src/app/core/models/datatable.model';
import { UserModel } from '../models/user.model';
import { UserSearchModel } from '../models/user-search.model';
import { HTTP_SERVICE, HttpInterface } from 'src/app/shared/common/http.interface';
import { UserRoleModel } from '../models/user-role';
import { ReleaseVersionModal } from '../models/release-version-modal';
import { ReleaseVersionSearchModal } from '../models/realse-version-search-modal';
import { SelectListItem } from 'src/app/core/models/select-list-item.model';

@Injectable()
export class UserService implements UserInterface {

  constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) {
  }

  getAllPagedUser(searchModel: UserSearchModel): Observable<BaseResponseModel<DataTableModel<UserModel>>> {
    if (!searchModel) {
      throw 'search model is empty';
    }
    let parameters = new HttpParams()
      .set('start', searchModel.page.toString())
      .set('length', searchModel.pageSize.toString())
      .set('WildSearch', searchModel.Search);
    return this._httpService.get<BaseResponseModel<DataTableModel<UserModel>>>(API.GET_ALL_USERS, parameters);
  }

  getUserRoles(searchModel: UserSearchModel): Observable<BaseResponseModel<DataTableModel<UserRoleModel>>> {
    if (!searchModel) {
      throw 'search model is empty';
    }

    let parameters = new HttpParams()
      .set('start', searchModel.page.toString())
      .set('length', searchModel.pageSize.toString())
      .set('SearchName', searchModel.Search);

    return this._httpService.get<BaseResponseModel<DataTableModel<UserRoleModel>>>(API.GET_USER_ROLE, parameters);
  }

  createUserRole(model: UserRoleModel): Observable<BaseResponseModel<UserRoleModel>> {
    return this._httpService.post<BaseResponseModel<UserRoleModel>>(API.CREATE_USER_ROLE, model);
  }

  UpdateUserRole(model: UserRoleModel): Observable<BaseResponseModel<UserRoleModel>> {
    return this._httpService.post<BaseResponseModel<UserRoleModel>>(API.UPDATE_USER_ROLE, model);
  }

  deleteUserRoleById(roleId: number): Observable<BaseResponseModel<UserRoleModel>> {
    let id = { Id: roleId }
    return this._httpService.post<BaseResponseModel<UserRoleModel>>(API.DELETE_USER_ROLE, id);
  }

  getUpdateUserRoleDetails(roleId: number): Observable<BaseResponseModel<UserRoleModel>> {
    let params = new HttpParams().set('id', roleId);
    return this._httpService.get<BaseResponseModel<UserRoleModel>>(API.GET_USER_ROLE_BY_ID, params);
  };

  createUser(model: UserModel): Observable<BaseResponseModel<UserModel>> {
    return this._httpService.post<BaseResponseModel<UserModel>>(API.CREATE_USER, model);
  };

  updateUser(model: UserModel): Observable<BaseResponseModel<UserModel>> {
    return this._httpService.post<BaseResponseModel<UserModel>>(API.UPDATE_USER, model);
  };

  getUserRoleDropdownList(): Observable<BaseResponseModel<DataTableModel<string>>> {
    return this._httpService.get<BaseResponseModel<DataTableModel<string>>
    >(API.GET_USER_ROLE_DROPDOWN_LIST);
  };

  getUserById(userId: number): Observable<BaseResponseModel<UserModel>> {
    let params = new HttpParams().set('id', userId);
    return this._httpService.get<BaseResponseModel<UserModel>>(API.GET_USER_DETAILS_BY_ID, params);
  };

  deleteUserById(userId: number): Observable<BaseResponseModel<UserModel>> {
    let id = { Id: userId }
    return this._httpService.post<BaseResponseModel<UserModel>>(API.DELETE_USER_BYID, id);
  }

  getUserCodeDetailsByCode(code: string): Observable<BaseResponseModel<UserModel>> {
    let params = new HttpParams().set('Code', code);
    return this._httpService.get<BaseResponseModel<UserModel>>(API.GET_USER_DETAILS_BY_CODE, params);
  }

  exportUsers(searchModel: UserSearchModel): Observable<Blob> {
    let parameters = new HttpParams()
      .set("WildSearch", searchModel.Search);
    return this._httpService.getFile(
      API.EXPORT_USERS,
      parameters
    );
  }

  getDepartmentDropdownList(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_DEPARTMENTS
    );
  }

  GetAvailableSupervisors(): Observable<BaseResponseModel<Array<SelectListItem>>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_SUPERVISORS
    );
  }

  getStoreList(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_STORE_LIST
    );
  }

  getAvailableAOMSelectList(): Observable<BaseResponseModel<Array<SelectListItem>>> {
      return this._httpService.get<BaseResponseModel<Array<SelectListItem>>>(
        API.GET_SELECT_AOM
      );
    }
  // release verison
  createReleaseVersion(modal: ReleaseVersionModal): Observable<BaseResponseModel<ReleaseVersionModal>> {
    return this._httpService.post<BaseResponseModel<ReleaseVersionModal>>(API.CREATE_RELEASE_VERSION, modal);
  }

  getReleaseVersion(searchModel: ReleaseVersionSearchModal): Observable<BaseResponseModel<ReleaseVersionModal>> {
    let parameters = new HttpParams()
      .set('Start', searchModel.page)
      .set('Length', searchModel.pageSize)

    return this._httpService.get<BaseResponseModel<ReleaseVersionModal>>(
      API.GET_RELEASE_VERSION, parameters
    );
  }
}
