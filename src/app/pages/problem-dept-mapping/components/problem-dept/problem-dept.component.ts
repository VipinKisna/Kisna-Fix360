import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { PROBLEM_DEPT_SERVICE } from '../../services/problem-dept.interface';
import { ProblemDeptService } from '../../services/problem-dept.service';
import { ComplaintTypeSearchModel } from 'src/app/pages/complaint-type/model/complete-type-search.model';
import { HttpStatus } from 'src/app/core/models/http-status';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { DataTableModel } from 'src/app/core/models/datatable.model';
import { ProblemResponse } from '../../model/problem-response.model';
import { PageChangedEvent, PaginationComponent } from 'ngx-bootstrap/pagination';
import { SweetAlertService } from 'src/app/shared/ui/services/sweet-alert.service';
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from 'src/app/core/services/user-auth.interface';

@Component({
  selector: 'app-problem-dept',
  templateUrl: './problem-dept.component.html',
})
export class ProblemDeptComponent implements OnInit {

  //#region Fields

  itemsPerPage: 10;
  currentPage: number = 0;
  problemsList: DataTableModel<ProblemResponse>;
  complaintTypeSearchModel: ComplaintTypeSearchModel;
  @ViewChild("pagination") pagination: PaginationComponent;

  //#endregion

  //#region Constructor

  constructor(@Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
    private _sweetAlertService: SweetAlertService,
    private _router: Router,
    private _uiLoader: NgxUiLoaderService,
    @Inject(PROBLEM_DEPT_SERVICE) private _problemDeptService: ProblemDeptService) { }

  //#endregion

  //#region Utilities

  private loadDepartmentProblemList() {
    this._uiLoader.start();

    this._problemDeptService.getProblemDepartmentMappingList(this.complaintTypeSearchModel)
      .subscribe((response) => {
        this.problemsList.RecordsTotal = response?.Data?.RecordsTotal;
        this.problemsList.DataList = response?.Data?.Data;
        this._uiLoader.stop();
        this.problemsList.StartIndex =
          (this.complaintTypeSearchModel.page - 1) * this.complaintTypeSearchModel.pageSize + 1;
        this.problemsList.EndIndex =
          (this.complaintTypeSearchModel.page - 1) * this.complaintTypeSearchModel.pageSize +
          this.complaintTypeSearchModel.pageSize;
        if (
          this.problemsList.EndIndex >
          this.problemsList.RecordsTotal
        ) {
          this.problemsList.EndIndex =
            this.problemsList.RecordsTotal;
        }
        if (response.Status === HttpStatus.Success) {
          this.problemsList.DataList = response.Data.Data;
          this._uiLoader.stop();
        } else {
          this._uiLoader.stop();
          this.problemsList.DataList.splice(0);
        }
      });
  }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.complaintTypeSearchModel = new ComplaintTypeSearchModel();
    this.problemsList = new DataTableModel<ProblemResponse>();
    this.complaintTypeSearchModel.Name = '';
    this.loadDepartmentProblemList();
  }

  navigate() {
    this._router.navigate(['/department-problem/create']);
  }

  loadTableData() {
    this.loadDepartmentProblemList();
  }

  update(id: number) {
    this._router.navigate(['/department-problem/update'], { queryParams: { categoryId: id } });
  }

  deleteTypeById(id: number) {
    if (!id) {
      return;
    }
    //show confirmation popup
    this._sweetAlertService.deleteConfirmationAlert().then((result) => {
      if (!result.value) {
        return;
      }

      //delete the record
      this._uiLoader.start();
      this._problemDeptService.deleteProblemDepartmentById(id).subscribe(
        (response) => {
          if (response.Status == HttpStatus.Success) {
            this._sweetAlertService.deleteConfirmationSuccessAlert();
            this.loadDepartmentProblemList();
            this._uiLoader.stop();
          } else {
            this._sweetAlertService.deleteConfirmationFailedAlert();
          }
        },
        (error) => {
          this._uiLoader.stop();
          this._sweetAlertService.deleteConfirmationFailedAlert(null, error);
        }
      );
    });
  }

  onItemsPerPageChange(event) {
    this.complaintTypeSearchModel.page = 1;
    this.pagination.selectPage(1);
    this.complaintTypeSearchModel.pageSize = event.target.value;
    this.loadDepartmentProblemList();
  }

  pageChanged(event: PageChangedEvent): void {
    const pageSize = 5;
    const currentPage = event.page;
    const length = pageSize;
    this.complaintTypeSearchModel.page = currentPage;
    this.complaintTypeSearchModel.page = (currentPage - 1) * pageSize;
    this.complaintTypeSearchModel.pageSize = length;
    this.loadDepartmentProblemList();
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  //#endregion

}
