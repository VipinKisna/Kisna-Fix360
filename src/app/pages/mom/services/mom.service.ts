import { Inject, Injectable } from "@angular/core";
import { HTTP_SERVICE, HttpInterface } from "src/app/shared/common/http.interface";
import { Observable } from "rxjs";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DropdownListModel } from "../model/dropdown-list.model";
import { MomInterface } from "./mom.interface";
import { API } from "../constants/api.const";
import { HttpParams } from "@angular/common/http";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { SendMailModel } from "../model/send-mail.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { MomModel } from "../model/mom.model";
import { UserSearchModel } from "src/app/shared/models/user-search.model";
import { UserModel } from "../../settings/user-management/models/user.model";

@Injectable({
  providedIn: "root",
})
export class MomService implements MomInterface {
  constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) { }

  getAllDropdownList(): Observable<BaseResponseModel<DropdownListModel>> {
    return this._httpService.get<BaseResponseModel<DropdownListModel>>(
      API.GET_DROPDOWN_LIST
    );
  }

  getAomDropdownList(
    id: number
  ): Observable<BaseResponseModel<SelectListItem>> {
    let params = new HttpParams().set("StoreId", id);
    return this._httpService.get<
      BaseResponseModel<SelectListItem>
    >(API.GET_AOM_DROPDOWN_LIST, params);
  }

  createMom(model: MomModel): Observable<BaseResponseModel<MomModel>> {
    return this._httpService.post<BaseResponseModel<MomModel>>(
      API.CREATE_MOM,
      model
    );
  }

  updateMom(model: MomModel): Observable<BaseResponseModel<MomModel>> {
    return this._httpService.post<BaseResponseModel<MomModel>>(
      API.UPDATE_MOM_LIST,
      model
    );
  }

  sendMail(model: SendMailModel): Observable<BaseResponseModel<SendMailModel>> {

    return this._httpService.post<BaseResponseModel<SendMailModel>>(
      API.SEND_MAIL,
      model
    );
  }

  getMomByID(id: number): Observable<BaseResponseModel<MomModel>> {
    let params = new HttpParams().set("id", id);
    return this._httpService.get<BaseResponseModel<MomModel>>(
      API.GET_MOM_BY_ID,
      params
    );
  }

  deleteMomByID(id: number): Observable<BaseResponseModel<any>> {
    let momId = { id: id }
    return this._httpService.post<BaseResponseModel<any>>(
      API.DELETE_MOM_BY_ID,
      momId
    );
  }

  exportMom(searchModel: UserSearchModel,
    startDate: string,
    endDate: string): Observable<Blob> {
    let parameters = new HttpParams()
      .set("SearchStoreId", searchModel.SearchStoreId ?? 0)
      .set("SearchStartDate", startDate ?? "")
      .set("SearchEndDate", endDate ?? "");
    return this._httpService.getFile(API.EXPORT_MOM, parameters);
  }

  getMomList(
    searchModel: UserSearchModel,
    startDate: string,
    endDate: string
  ): Observable<BaseResponseModel<DataTableModel<MomModel>>> {
    if (!searchModel) {
      throw "search model is empty";
    }
    ;
    let parameters = new HttpParams()
      .set("start", searchModel.page.toString())
      .set("length", searchModel.pageSize.toString())
      .set("SearchStoreId", searchModel.SearchStoreId ?? 0)
      .set("SearchStartDate", startDate ?? "")
      .set("SearchEndDate", endDate ?? "");
    return this._httpService.get<
      BaseResponseModel<DataTableModel<MomModel>>
    >(API.GET_MOM_LIST, parameters);
  }

  getUserById(userId: number): Observable<BaseResponseModel<UserModel>> {
    let params = new HttpParams().set('id', userId);
    return this._httpService.get<BaseResponseModel<UserModel>>(API.GET_USER_DETAILS_BY_ID, params);
  };
}
