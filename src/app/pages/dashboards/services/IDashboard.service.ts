import { InjectionToken } from "@angular/core";
import { Observable } from "rxjs";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { UserModel } from "src/app/shared/models/user.model";
import { SearchBdayAnniversaryModel } from "../models/bday-anniversary.model";
import { CountResponseModel, DashboardResponseModel } from "../models/dashboard-response.model";
import { BdayAnniveryResponseDetails } from "../models/bday-anniversary.response.model";
import { DashboardSearchModel } from "src/app/core/models/dashboard-search.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";

export const DASHBOARD_SERVICE = new InjectionToken("dashboard service");

export interface IDashboardService {

  //#region Fields
  getDashBoardData(searchModel: DashboardSearchModel): Observable<BaseResponseModel<DataTableModel<DashboardResponseModel>>>;
  getSummaryAnalysiss(searchModel: DashboardSearchModel): Observable<BaseResponseModel<DataTableModel<any>>>;
  getDashboardCount(searchModel: DashboardSearchModel): Observable<BaseResponseModel<DataTableModel<CountResponseModel>>>;
  getBdayAnniversaryData(Model: SearchBdayAnniversaryModel): Observable<BaseResponseModel<DataTableModel<BdayAnniveryResponseDetails>>>
  getAllDropdownList(): Observable<BaseResponseModel<SelectListItem>>;
  getMangerStore(Id: number): Observable<BaseResponseModel<SelectListItem>>;
  getUserById(id: number): Observable<BaseResponseModel<UserModel>>;

  //#endregion


}
