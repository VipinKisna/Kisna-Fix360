import { Observable } from "rxjs";
import { API } from "../constants/api.const";
import { Inject, Injectable } from "@angular/core";
import { HTTP_SERVICE, HttpInterface } from "src/app/shared/common/http.interface";
import { ProblemDeptInterface } from "./problem-dept.interface";
import { CreateProblem } from "../model/create-problem.model";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { ComplaintTypeSearchModel } from "../../complaint-type/model/complete-type-search.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { HttpParams } from "@angular/common/http";
import { ProblemResponse } from "../model/problem-response.model";
import { GetProblemResponse } from "../model/getproblem.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";

@Injectable()
export class ProblemDeptService implements ProblemDeptInterface {

  constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) { }

  createProblemDepartmentMapping(model: CreateProblem): Observable<BaseResponseModel<CreateProblem>> {
    return this._httpService.post<BaseResponseModel<CreateProblem>>(API.CREATE_PROBLEM, model);
  }

  getProblemDepartmentMappingList(searchModel: ComplaintTypeSearchModel): Observable<BaseResponseModel<DataTableModel<ProblemResponse>>> {
    let param = new HttpParams()
      .set("SearchCategoryName", searchModel.Name)
      .set('start', searchModel.page.toString())
      .set('length', searchModel.pageSize.toString())
    return this._httpService.get<BaseResponseModel<DataTableModel<ProblemResponse>>>(API.GET_ALL_DEPARTMENT_PROBLEM, param);
  }

  getStoreList(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_STORE_LIST
    );
  }

  getDropdownList(): Observable<BaseResponseModel<SelectListItem>> {
    let params = new HttpParams()
      .set("Id", '-1')

    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_DROPDOWN_DATA, params
    );
  }

  getUserDropdown(): Observable<BaseResponseModel<SelectListItem>> {
    return this._httpService.get<BaseResponseModel<SelectListItem>>(
      API.GET_USER_DROPDOWN
    );
  }

  getProblemDepartmentById(id: number): Observable<BaseResponseModel<GetProblemResponse>> {
    if (!id) {
      return;
    }
    let parameters = new HttpParams().set("Id", id.toString());
    return this._httpService.get<BaseResponseModel<GetProblemResponse>>(
      API.GET_DROPDOWN_DATA,
      parameters
    );
  }

  deleteProblemDepartmentById(id: number): Observable<BaseResponseModel<string>> {
    if (!id) {
      throw "id is not valid";
    }
    return this._httpService.post<BaseResponseModel<string>>(
      API.DELETE_PROBLEM_BY_ID, { CategoryId: id }
    );
  }

  getUserByDeparment(deparmentsIds: string): Observable<BaseResponseModel<string>> {
    if (!deparmentsIds) {
      throw "id is not valid";
    }
    let ids = new HttpParams().set("departmentIds", deparmentsIds);

    return this._httpService.get<BaseResponseModel<string>>(
      API.GET_USERS_BY_DEPARMENT, ids
    );
  }
}
