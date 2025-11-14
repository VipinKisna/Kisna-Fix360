import { Observable } from "rxjs";
import { InjectionToken } from "@angular/core";
import { UserSearchModel } from "../models/user-search.model";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { UserModel } from "../models/user.model";
import { UserRoleModel } from "../models/user-role";
import { ReleaseVersionModal } from "../models/release-version-modal";
import { ReleaseVersionSearchModal } from "../models/realse-version-search-modal";
import { SelectListItem } from "src/app/core/models/select-list-item.model";

export const USER_SERVICE = new InjectionToken("user service");

export interface UserInterface {


  getAllPagedUser(searchModelsearchModel: UserSearchModel): Observable<BaseResponseModel<DataTableModel<UserRoleModel>>>;

  getUserRoles(searchModelsearchModel: UserSearchModel): Observable<BaseResponseModel<DataTableModel<UserRoleModel>>>;

  deleteUserRoleById(id: number): Observable<BaseResponseModel<UserRoleModel>>;

  createUserRole(model: UserRoleModel): Observable<BaseResponseModel<UserRoleModel>>;

  UpdateUserRole(model: UserRoleModel): Observable<BaseResponseModel<UserRoleModel>>;

  getUpdateUserRoleDetails(id: number): Observable<BaseResponseModel<UserRoleModel>>;

  exportUsers(searchModel: UserSearchModel): Observable<Blob>;

  createUser(model: UserModel): Observable<BaseResponseModel<UserModel>>;

  updateUser(model: UserModel): Observable<BaseResponseModel<UserModel>>;

  getStoreList(): Observable<BaseResponseModel<SelectListItem>>;

  getUserRoleDropdownList(): Observable<BaseResponseModel<DataTableModel<string>>>;

  getUserById(id: number): Observable<BaseResponseModel<UserModel>>;

  deleteUserById(id: number): Observable<BaseResponseModel<UserModel>>;

  getUserCodeDetailsByCode(code: string): Observable<BaseResponseModel<UserModel>>;

  getDepartmentDropdownList(): Observable<BaseResponseModel<Array<SelectListItem>>>;

  GetAvailableSupervisors(): Observable<BaseResponseModel<Array<SelectListItem>>>;

  getAvailableAOMSelectList(): Observable<BaseResponseModel<Array<SelectListItem>>>;

  // version
  createReleaseVersion(modal: ReleaseVersionModal): Observable<BaseResponseModel<ReleaseVersionModal>>;

  getReleaseVersion(searchModel: ReleaseVersionSearchModal): Observable<BaseResponseModel<ReleaseVersionModal>>;

}
