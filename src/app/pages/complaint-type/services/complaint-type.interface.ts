import { Observable } from "rxjs";
import { InjectionToken } from "@angular/core";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { ComplaintTypeModel } from "../model/complaint-type.model";
import { ComplaintTypeSearchModel } from "../model/complete-type-search.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";

export const COMPLAINT_TYPE_SERVICE = new InjectionToken("complaint service");

export interface ComplaintTypeInterface {

  getParentTypeList(): Observable<BaseResponseModel<SelectListItem>>;

  createCompaintType(model: ComplaintTypeModel): Observable<BaseResponseModel<ComplaintTypeModel>>;

  getComplaintTypeList(searchModel: ComplaintTypeSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintTypeModel>>>;

  deleteTypeById(id: number): Observable<BaseResponseModel<string>>;

  getTypeDataById(id: number): Observable<BaseResponseModel<ComplaintTypeModel>>;

  updateCompaintType(model: ComplaintTypeModel): Observable<BaseResponseModel<ComplaintTypeModel>>;
}
