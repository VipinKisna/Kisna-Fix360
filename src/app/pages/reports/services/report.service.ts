import { Inject, Injectable, } from "@angular/core";
import { Observable } from "rxjs";
import { HttpParams } from "@angular/common/http";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { HTTP_SERVICE, HttpInterface } from "src/app/shared/common/http.interface";
import { complaintSearchModel } from "../model/complaint-search-model";
import { AllComplaintSearchModel } from "../model/all-complaint-search.model";
import { UserModel } from "src/app/shared/models/user.model";
import { API } from "../constants/api.const";
import { ReportInterface } from "./report.interface";
import { ComplaintSummaryModel } from "../model/complaint-summary.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { ComplaintModel } from "../model/complaint-model";
import { ComplaintSearchModel } from "../../complaints/model/complaint-search-model";

@Injectable()
export class ReportService implements ReportInterface {

  constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) { }

  getStoreZoneList(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_SELECT_ZONE_LIST
    );
  }

  getStoreList(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_STORE_LIST_IN_COMPLAINT_LIST
    );
  }

  getAvailableAOMSelectList(): Observable<BaseResponseModel<Array<SelectListItem>>> {
    return this._httpService.get<BaseResponseModel<Array<SelectListItem>>>(
      API.GET_SELECT_AOM
    );
  }

  getUserById(userId: number): Observable<BaseResponseModel<UserModel>> {
    let params = new HttpParams().set('id', userId);
    return this._httpService.get<BaseResponseModel<UserModel>>(API.GET_USER_DETAILS_BY_ID, params);
  }

  createComplaint(formData: FormData): Observable<BaseResponseModel<string>> {
    if (!formData) {
      throw 'user details are empty';
    }

    return this._httpService.post<BaseResponseModel<string>>(API.CREATE_COMPLAINT, formData);
  }

  addFeedback(model: FormData): Observable<BaseResponseModel<string>> {
    if (!model) {
      throw 'feedback are empty';
    }

    return this._httpService.post<BaseResponseModel<string>>(API.ADD_FEEDBACK, model);
  };

  updateComplaint(formData: FormData): Observable<BaseResponseModel<string>> {
    if (!formData) {
      throw 'user details are empty';
    }

    return this._httpService.post<BaseResponseModel<string>>(API.UPDATE_COMPLAINT, formData);
  };

  getComplaintViewById(id: number): Observable<BaseResponseModel<ComplaintModel>> {
    let param = new HttpParams().set("Id", id);
    return this._httpService.get<BaseResponseModel<ComplaintModel>>(
      API.GET_COMPLAINT_VIEW_BYID, param
    );
  }

  getAllComplaintsClarifications(searchModel: ComplaintSearchModel): Observable<BaseResponseModel<string>> {
    let parameters = new HttpParams().set("HeadId", searchModel.HeadId);
    return this._httpService.get<BaseResponseModel<string>>(
      API.GET_COMPLAINTS_CLARIFICATIONS,
      parameters
    );
  }

  getAllComplaints(allComplaintSearchModel: AllComplaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintModel>>> {
    let params = new HttpParams()
      .set("SearchNumber", allComplaintSearchModel.SearchNumber)
      .set("SearchComplaintStatus", allComplaintSearchModel.SearchComplaintStatus)
      .set("SearchComplaintPriority", allComplaintSearchModel.SearchComplaintPriority)
      .set("SearchStoreId", allComplaintSearchModel.SearchStoreId)
      .set("SearchClassificationId", allComplaintSearchModel.SearchClassificationId)
      .set('start', allComplaintSearchModel.page.toString())
      .set('length', allComplaintSearchModel.pageSize.toString())
      .set('SearchStartDate', allComplaintSearchModel.FromDate)
      .set('SearchEndDate', allComplaintSearchModel.ToDate)
      .set("SearchZoneName", allComplaintSearchModel.SearchZoneName)
      .set("SearchAOMId", allComplaintSearchModel.SearchAOMId)
    return this._httpService.get<BaseResponseModel<DataTableModel<any>>>(API.GET_COMPLAINT_LIST, params);
  }

  exportAllComplaints(model: AllComplaintSearchModel): Observable<Blob> {
    if (!model) {
      throw "xml model is empty";
    }
    let params = new HttpParams()
      .set("SearchNumber", model.SearchNumber)
      .set("SearchClassificationId", model.SearchClassificationId)
      .set("SearchComplaintStatus", model.SearchComplaintStatus)
      .set("SearchComplaintPriority", model.SearchComplaintPriority)
      .set('SearchStartDate', model.FromDate)
      .set('SearchEndDate', model.ToDate)
      .set('SearchAOMId', model.SearchAOMId)
      .set('SearchStoreId', model.SearchStoreId)
      .set('SearchZoneName', model.SearchZoneName);
    return this._httpService.getFile(API.GET_COMPLAINT_EXCEL_LIST, params);
  }

  exportDepartmentWiseReport(model: AllComplaintSearchModel): Observable<Blob> {
    if (!model) {
      throw "search model is empty";
    }
    let params = new HttpParams()
      .set("SearchNumber", model.SearchNumber)
      .set("SearchClassificationId", model.SearchClassificationId)
      .set("SearchComplaintStatus", model.SearchComplaintStatus)
      .set("SearchComplaintPriority", model.SearchComplaintPriority)
      .set('SearchStartDate', model.FromDate)
      .set('SearchEndDate', model.ToDate)
      .set('SearchAOMId', model.SearchAOMId)
      .set('SearchStoreId', model.SearchStoreId)
      .set('SearchZoneName', model.SearchZoneName);

    return this._httpService.getFile(API.GET_DEPARTMENT_EXCEL_LIST, params);
  }

  exportZoneWiseReport(model: AllComplaintSearchModel): Observable<Blob> {
    if (!model) {
      throw "search model is empty";
    }
    let params = new HttpParams()
      .set("SearchNumber", model.SearchNumber)
      .set("SearchClassificationId", model.SearchClassificationId)
      .set("SearchComplaintStatus", model.SearchComplaintStatus)
      .set("SearchComplaintPriority", model.SearchComplaintPriority)
      .set('SearchStartDate', model.FromDate)
      .set('SearchEndDate', model.ToDate)
      .set('SearchStoreId', model.SearchAOMId)
      .set('SearchAOMId', model.SearchAOMId)
      .set('SearchZoneName', model.SearchZoneName);
    return this._httpService.getFile(API.GET_ZONE_EXCEL_LIST, params);
  }

  exportPriorityWiseReport(model: AllComplaintSearchModel): Observable<Blob> {
    if (!model) {
      throw "search model is empty";
    }
    let params = new HttpParams()
      .set("SearchNumber", model.SearchNumber)
      .set("SearchClassificationId", model.SearchClassificationId)
      .set("SearchComplaintStatus", model.SearchComplaintStatus)
      .set("SearchComplaintPriority", model.SearchComplaintPriority)
      .set('SearchStartDate', model.FromDate)
      .set('SearchEndDate', model.ToDate)
      .set('SearchAOMId', model.SearchAOMId)
      .set('SearchStoreId', model.SearchStoreId)
      .set('SearchZoneName', model.SearchZoneName);
    return this._httpService.getFile(API.GET_PRIORITY_EXCEL_LIST, params);
  }

  exportAomWiseReport(model: AllComplaintSearchModel): Observable<Blob> {
    if (!model) {
      throw "search model is empty";
    }
    let params = new HttpParams()
      .set("SearchNumber", model.SearchNumber)
      .set("SearchClassificationId", model.SearchClassificationId)
      .set("SearchComplaintStatus", model.SearchComplaintStatus)
      .set("SearchComplaintPriority", model.SearchComplaintPriority)
      .set('SearchStartDate', model.FromDate)
      .set('SearchEndDate', model.ToDate)
      .set('SearchAOMId', model.SearchAOMId)
      .set('SearchStoreId', model.SearchStoreId)
      .set('SearchZoneName', model.SearchZoneName);
    return this._httpService.getFile(API.GET_AOMWISE_EXCEL_LIST, params);
  }

  getCountComplaintList(searchModel: complaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>> {
    let param = new HttpParams()
      .set("Year", searchModel.Year);

    return this._httpService.get<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>>(API.GET_COUNT, param);
  }
}
