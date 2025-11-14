import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API } from "../constants/api.const";
import { HttpParams } from "@angular/common/http";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { HTTP_SERVICE, HttpInterface } from "src/app/shared/common/http.interface";
import { ComplaintTypeInterface } from "./complaint-type.interface";
import { ComplaintTypeModel } from "../model/complaint-type.model"
import { ComplaintTypeSearchModel } from "../model/complete-type-search.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";

@Injectable()
export class ComplaintTypeService implements ComplaintTypeInterface {

  constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) { }

  getParentTypeList(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_PARENT_TYPE
    );
  }

  createCompaintType(model: ComplaintTypeModel): Observable<BaseResponseModel<ComplaintTypeModel>> {
    return this._httpService.post<BaseResponseModel<ComplaintTypeModel>>(API.CREATE_COMPLAINR_TYPE, model);
  }

  getComplaintTypeList(searchModel: ComplaintTypeSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintTypeModel>>> {
    let param = new HttpParams()
      .set("SearchName", searchModel.Name)
      .set('start', searchModel.page.toString())
      .set('length', searchModel.pageSize.toString())
    return this._httpService.get<BaseResponseModel<DataTableModel<ComplaintTypeModel>>>(API.GET_COMPLAINTS_TYPE_LIST, param);
  }

  deleteTypeById(id: number): Observable<BaseResponseModel<string>> {
    if (!id) {
      throw "id is not valid";
    }
    return this._httpService.post<BaseResponseModel<string>>(
      API.DELETE_TYPE_BY_ID, { id }
    );
  }

  getTypeDataById(id: number): Observable<BaseResponseModel<ComplaintTypeModel>> {
    if (!id) {
      return;
    }
    let parameters = new HttpParams().set("Id", id);
    return this._httpService.get<BaseResponseModel<ComplaintTypeModel>>(
      API.GET_TYPE_BY_ID,
      parameters
    );
  }

  updateCompaintType(model: ComplaintTypeModel): Observable<BaseResponseModel<ComplaintTypeModel>> {
    return this._httpService.post<BaseResponseModel<ComplaintTypeModel>>(API.UPDATE_TYPE_BY_ID, model);
  }
}
