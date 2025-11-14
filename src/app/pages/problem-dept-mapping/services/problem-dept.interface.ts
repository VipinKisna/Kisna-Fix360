import { InjectionToken } from "@angular/core";
import { CreateProblem } from "../model/create-problem.model";
import { Observable } from "rxjs";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { ComplaintTypeSearchModel } from "../../complaint-type/model/complete-type-search.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { ProblemResponse } from "../model/problem-response.model";
import { GetProblemResponse } from "../model/getproblem.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";

export const PROBLEM_DEPT_SERVICE = new InjectionToken("problem dept service");

export interface ProblemDeptInterface {

  createProblemDepartmentMapping(model: CreateProblem): Observable<BaseResponseModel<CreateProblem>>;

  getProblemDepartmentMappingList(searchModel: ComplaintTypeSearchModel): Observable<BaseResponseModel<DataTableModel<ProblemResponse>>>;

  getDropdownList(categoryId: number): Observable<BaseResponseModel<SelectListItem>>;

  getStoreList(): Observable<BaseResponseModel<SelectListItem>>;

  getUserDropdown(): Observable<BaseResponseModel<SelectListItem>>;

  getProblemDepartmentById(id: number): Observable<BaseResponseModel<GetProblemResponse>>;

  deleteProblemDepartmentById(id: number): Observable<BaseResponseModel<string>>;
}
