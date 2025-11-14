import { Inject, Injectable } from "@angular/core";
import { IDashboardService } from "./IDashboard.service";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { API } from "../constants/api.const";
import { UserModel } from "src/app/shared/models/user.model";
import { HTTP_SERVICE, HttpInterface } from "src/app/shared/common/http.interface";
import { DashboardSearchModel } from 'src/app/core/models/dashboard-search.model';
import { CountResponseModel, DashboardResponseModel } from '../models/dashboard-response.model';
import { BdayAnniveryResponseDetails } from '../models/bday-anniversary.response.model';
import { SearchBdayAnniversaryModel } from '../models/bday-anniversary.model';
import { SelectListItem } from "src/app/core/models/select-list-item.model";

@Injectable({
  providedIn: 'root'
})
export class DashboardService implements IDashboardService {
  //#region Constructor

  constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface, private _http: HttpClient) { }

  //#endregion
  //#region Methods
  getDashBoardData(searchModel: DashboardSearchModel): Observable<BaseResponseModel<DataTableModel<DashboardResponseModel>>> {
    let param = new HttpParams()
      .set("Year", searchModel.year)
    return this._httpService.get<BaseResponseModel<DataTableModel<DashboardResponseModel>>>(API.Dashboard_Data_FromComplaint, param);
  }
  getSummaryAnalysiss(searchModel: DashboardSearchModel): Observable<BaseResponseModel<DataTableModel<any>>> {
    let param = new HttpParams()
      .set("Year", searchModel.year)
    return this._httpService.get<BaseResponseModel<DataTableModel<any>>>(API.COMPLAINT_ANALYSISS, param);
  }
  getDashboardCount(searchModel: DashboardSearchModel): Observable<BaseResponseModel<DataTableModel<CountResponseModel>>> {
    let param = new HttpParams()
      .set("Status", searchModel.status)
      .set("StartDate", searchModel.FromDate)
      .set("EndDate", searchModel.ToDate)
    return this._httpService.get<BaseResponseModel<DataTableModel<CountResponseModel>>>(API.GET_DASHBOARD_COUNT, param);
  }
  getBdayAnniversaryData(Model: SearchBdayAnniversaryModel): Observable<BaseResponseModel<DataTableModel<BdayAnniveryResponseDetails>>> {
    return this._http.post<BaseResponseModel<DataTableModel<BdayAnniveryResponseDetails>>>(API.GET_BDAY_ANNIVERSARY, Model);
  }
  getAllDropdownList(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_DROPDOWN_LIST
    );
  }
  getMangerStore(Id: number): Observable<BaseResponseModel<any>> {
    let params = new HttpParams().set('ManagerId', Id);
    return this._httpService.get<BaseResponseModel<any>>(
      API.GET_MANAGER_STORE, params
    );
  }
  getUserById(userId: number): Observable<BaseResponseModel<UserModel>> {
    let params = new HttpParams().set('id', userId);
    return this._httpService.get<BaseResponseModel<UserModel>>(API.GET_USER_DETAILS_BY_ID, params);
  };
  //#endregion



}
