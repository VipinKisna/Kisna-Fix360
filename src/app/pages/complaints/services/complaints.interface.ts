import { Observable } from "rxjs";
import { InjectionToken } from "@angular/core";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { ComplaintSearchModel } from "../model/complaint-search-model";
import { AllComplaintSearchModel } from "../model/all-complaint-search.model";
import { ComplaintList } from "../model/complaint-response-model";
import { ComplaintActivityModel } from "../model/activity-response.model";
import { UserModel } from "src/app/shared/models/user.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { ComplaintSummaryModel } from "../../reports/model/complaint-summary.model";
import { ComplaintModel } from "../../reports/model/complaint-model";

export const COMPLAINT_SERVICE = new InjectionToken("complaint service");

export interface ComplaintInterface {

  getAllComplaintsClarifications(searchModel: ComplaintSearchModel): Observable<BaseResponseModel<string>>;

  getAllComplaints(allComplaintSearchModel: AllComplaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintList>>>;

  createComplaint(formData: FormData): Observable<BaseResponseModel<string>>;

  updateComplaint(formData: FormData): Observable<BaseResponseModel<string>>;

  closeComplaint(formData: FormData): Observable<BaseResponseModel<string>>;

  reopenComplaint(formData: FormData): Observable<BaseResponseModel<string>>;

  transferComplaint(formData: FormData): Observable<BaseResponseModel<string>>;

  getComplaintDetailsById(id: number): Observable<BaseResponseModel<ComplaintList>>;

  getComplaintViewById(id: number): Observable<BaseResponseModel<ComplaintList>>;

  getActivityLog(id: number): Observable<BaseResponseModel<Array<ComplaintActivityModel>>>;

  deleteComplaintById(id: number): Observable<BaseResponseModel<string>>;

  exportAllComplaints(model: AllComplaintSearchModel): Observable<Blob>;

  exportDepartmentWiseReport(model: AllComplaintSearchModel): Observable<Blob>;

  exportZoneWiseReport(model: AllComplaintSearchModel): Observable<Blob>;

  exportPriorityWiseReport(model: AllComplaintSearchModel): Observable<Blob>;

  exportAomWiseReport(model: AllComplaintSearchModel): Observable<Blob>;

  addFeedback(model: FormData): Observable<BaseResponseModel<string>>;

  getStoreList(): Observable<BaseResponseModel<SelectListItem>>;

  getAvailableAOMSelectList(): Observable<BaseResponseModel<Array<SelectListItem>>>;

  getStoreZoneList(): Observable<BaseResponseModel<SelectListItem>>;

  getUserById(id: number): Observable<BaseResponseModel<UserModel>>;

  getDashBoardData(searchModel: ComplaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>>;

  getCountComplaintList(searchModel: ComplaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>>;

  postComplaintDiscussion(model: FormData): Observable<BaseResponseModel<ComplaintList>>;
}
