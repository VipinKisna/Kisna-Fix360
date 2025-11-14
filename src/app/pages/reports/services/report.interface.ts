import { Observable } from "rxjs";
import { InjectionToken } from "@angular/core";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { complaintSearchModel } from "../model/complaint-search-model";
import { AllComplaintSearchModel } from "../model/all-complaint-search.model";
import { ComplaintSummaryModel } from "../model/complaint-summary.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { ComplaintModel } from "../model/complaint-model";
import { ComplaintSearchModel } from "../../complaints/model/complaint-search-model";

export const REPORT_SERVICE = new InjectionToken("report service");

export interface ReportInterface {

  getStoreZoneList(): Observable<BaseResponseModel<SelectListItem>>;

  getStoreList(): Observable<BaseResponseModel<SelectListItem>>;

  getComplaintViewById(id: number): Observable<BaseResponseModel<ComplaintModel>>;

  getAvailableAOMSelectList(): Observable<BaseResponseModel<Array<SelectListItem>>>;

  exportAllComplaints(model: AllComplaintSearchModel): Observable<Blob>;

  exportDepartmentWiseReport(model: AllComplaintSearchModel): Observable<Blob>;

  exportZoneWiseReport(model: AllComplaintSearchModel): Observable<Blob>;

  exportPriorityWiseReport(model: AllComplaintSearchModel): Observable<Blob>;

  exportAomWiseReport(model: AllComplaintSearchModel): Observable<Blob>;

  getAllComplaintsClarifications(searchModel: ComplaintSearchModel): Observable<BaseResponseModel<string>>;

  getAllComplaints(allComplaintSearchModel: AllComplaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintModel>>>;

  getCountComplaintList(searchModel: complaintSearchModel): Observable<BaseResponseModel<DataTableModel<ComplaintSummaryModel>>>;
}
