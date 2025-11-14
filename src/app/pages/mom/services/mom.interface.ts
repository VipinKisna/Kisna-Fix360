import { InjectionToken } from "@angular/core";
import { DropdownListModel } from "../model/dropdown-list.model";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { Observable } from "rxjs";
import { MomModel } from "../model/mom.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { SendMailModel } from "../model/send-mail.model";

import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { UserModel } from "../model/user.model";
import { MomSearchModel } from "../model/mom-search.model";

export const MOM_SERVICE = new InjectionToken("mom service");

export interface MomInterface {
  getAllDropdownList(): Observable<BaseResponseModel<DropdownListModel>>;

  getAomDropdownList(
    id: number
  ): Observable<BaseResponseModel<SelectListItem>>;

  createMom(momModel: MomModel): Observable<BaseResponseModel<MomModel>>;

  updateMom(
    momModel: MomModel
  ): Observable<BaseResponseModel<MomModel>>;

  sendMail(
    MailModel: SendMailModel
  ): Observable<BaseResponseModel<SendMailModel>>;

  getMomByID(id: number): Observable<BaseResponseModel<MomModel>>;

  deleteMomByID(id: number): Observable<BaseResponseModel<any>>;

  exportMom(
    searchModel: MomSearchModel,
    startDate: string,
    endDate: string
  ): Observable<Blob>;

  getMomList(
    searchModel: MomSearchModel,
    startDate: string,
    endDate: string
  ): Observable<BaseResponseModel<DataTableModel<MomModel>>>;

  getUserById(id: number): Observable<BaseResponseModel<UserModel>>;

}
