import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API } from "../constants/api.const";
import { HttpParams } from "@angular/common/http";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { HTTP_SERVICE, HttpInterface } from "src/app/shared/common/http.interface";
import { ComplaintInterface } from "./complaints.interface";
import { AllComplaintSearchModel } from "../model/all-complaint-search.model";
import { ComplaintList } from "../model/complaint-response-model";
import { ComplaintActivityModel } from "../model/activity-response.model";
import { UserModel } from "src/app/shared/models/user.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { ComplaintSearchModel } from "../model/complaint-search-model";
import { ComplaintSummaryModel } from "../model/complaint-summary.model";
import { ComplaintModel } from "../model/complaint-model";

@Injectable()
export class ComplaintService implements ComplaintInterface {
  constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) { }

  getStoreZoneList(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_SELECT_ZONE_LIST
    );
  }

  getAllComplaintsClarifications(searchModel: ComplaintSearchModel): Observable<BaseResponseModel<string>> {
    let parameters = new HttpParams().set("HeadId", searchModel.HeadId);
    return this._httpService.get<BaseResponseModel<string>>(
      API.GET_COMPLAINTS_CLARIFICATIONS,
      parameters
    );
  }

  getUserById(userId: number): Observable<BaseResponseModel<UserModel>> {
    let params = new HttpParams().set('id', userId);
    return this._httpService.get<BaseResponseModel<UserModel>>(API.GET_USER_DETAILS_BY_ID, params);
  }

  getAllComplaints(allComplaintSearchModel: AllComplaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintList>>> {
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
  }

  updateComplaint(formData: FormData): Observable<BaseResponseModel<string>> {
    if (!formData) {
      throw 'user details are empty';
    }

    return this._httpService.post<BaseResponseModel<string>>(API.UPDATE_COMPLAINT, formData);
  }

  closeComplaint(formData: FormData): Observable<BaseResponseModel<string>> {
    if (!formData) {
      throw 'user details are empty';
    }

    return this._httpService.post<BaseResponseModel<string>>(API.CLOSE_COMPLAINT, formData);
  }

  reopenComplaint(formData: FormData): Observable<BaseResponseModel<string>> {
    if (!formData) {
      throw 'user details are empty';
    }

    return this._httpService.post<BaseResponseModel<string>>(API.REOPEN_COMPLAINT, formData);
  }

  transferComplaint(formData: FormData): Observable<BaseResponseModel<string>> {
    if (!formData) {
      throw 'complaint details are empty';
    }

    return this._httpService.post<BaseResponseModel<string>>(API.TRANSFER_COMPLAINT, formData);
  }

  getComplaintDetailsById(id: number): Observable<BaseResponseModel<ComplaintList>> {
    let param = new HttpParams().set("Id", id);
    return this._httpService.get<BaseResponseModel<ComplaintList>>(
      API.GET_COMPLAINT_DETAILS_BYID, param
    );
  }

  getComplaintViewById(id: number): Observable<BaseResponseModel<ComplaintList>> {
    let param = new HttpParams().set("Id", id);
    return this._httpService.get<BaseResponseModel<ComplaintList>>(
      API.GET_COMPLAINT_VIEW_BYID, param
    );
  }

  getActivityLog(id: number): Observable<BaseResponseModel<Array<ComplaintActivityModel>>> {
    let param = new HttpParams().set("ComplaintId", id);
    return this._httpService.get<BaseResponseModel<Array<ComplaintActivityModel>>>(
      API.GET_ACTIVITY_LOG, param
    );
  }

  deleteComplaintById(id: number): Observable<BaseResponseModel<string>> {
    if (!id) {
      throw "id is not valid";
    }
    return this._httpService.post<BaseResponseModel<string>>(
      API.DELETE_COMPLAINT_BY_ID, { id }
    );
  };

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

  getDashBoardData(searchModel: ComplaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>> {
    let param = new HttpParams()
      .set("Year", searchModel.Year)
    return this._httpService.get<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>>(API.Dashboard_Data_FromComplaint, param);
  }

  getCountComplaintList(searchModel: ComplaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>> {
    let param = new HttpParams()
      .set("Year", searchModel.Year)
    return this._httpService.get<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>>(API.GET_COUNT, param);
  }

  postComplaintDiscussion(model: FormData): Observable<BaseResponseModel<ComplaintList>> {
    if (!model) {
      throw 'feedback are empty';
    }

    return this._httpService.post<BaseResponseModel<ComplaintList>>(API.POST_COMPLAINT_DISCUSSION_, model);
  }
}
