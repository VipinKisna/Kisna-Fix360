import { Router } from "@angular/router";
import { Component, Inject, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { BsModalRef } from "ngx-bootstrap/modal";
import { HttpStatus } from "src/app/core/models/http-status";
import { ComplaintTypeModel } from "../../model/complaint-type.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { SweetAlertService } from "src/app/shared/ui/services/sweet-alert.service";
import { LoaderService } from "src/app/core/services/loader.service";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { PageChangedEvent, PaginationComponent } from "ngx-bootstrap/pagination";
import { ComplaintTypeSearchModel } from "../../model/complete-type-search.model";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { COMPLAINT_TYPE_SERVICE, ComplaintTypeInterface } from "../../services/complaint-type.interface";

@Component({
  selector: "app-complaints-type-list",
  templateUrl: "./complaints-type-list.component.html",
  styleUrls: ["./complaints-type-list.component.scss"],
})
export class ComplaintTypeListComponent implements OnInit {

  //#region Fields

  @ViewChild('createTypeModal', { static: true }) createTypeModal: TemplateRef<any>;
  @ViewChild('editTypeModal', { static: true }) editTypeModal: TemplateRef<any>;
  @ViewChild("pagination") pagination: PaginationComponent;
  createComplaintTypeForm: FormGroup;
  complaintSearchModel: ComplaintTypeSearchModel;
  complaintTypeModel: ComplaintTypeModel;
  complaintTypeModelData: ComplaintTypeModel;
  complaintTypeList: DataTableModel<ComplaintTypeModel>;
  itemsPerPage: number = 10;
  modalRef: BsModalRef;
  currentPage: number = 0;

  //#endregion

  //#region Constructor

  constructor(@Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
    private route: Router, private _loaderService: LoaderService,
    private _sweetAlertService: SweetAlertService,
    private _uiLoader: NgxUiLoaderService,
    @Inject(COMPLAINT_TYPE_SERVICE) private _complaintTypeService: ComplaintTypeInterface) { }

  //#endregion

  //#region Utilities

  private loadComplaintTypeList() {
    this._uiLoader.start();

    this._complaintTypeService.getComplaintTypeList(this.complaintSearchModel)
      .subscribe((response) => {
        this.complaintTypeList.RecordsTotal = response?.Data?.RecordsTotal;
        this.complaintTypeList.DataList = response?.Data?.Data;
        this._uiLoader.stop();
        this.complaintTypeList.StartIndex =
          (this.complaintSearchModel.page - 1) * this.complaintSearchModel.pageSize + 1;
        this.complaintTypeList.EndIndex =
          (this.complaintSearchModel.page - 1) * this.complaintSearchModel.pageSize +
          this.complaintSearchModel.pageSize;
        if (
          this.complaintTypeList.EndIndex >
          this.complaintTypeList.RecordsTotal
        ) {
          this.complaintTypeList.EndIndex =
            this.complaintTypeList.RecordsTotal;
        }
        if (response.Status === HttpStatus.Success) {
          this.complaintTypeList.DataList = response.Data.Data;
          this._uiLoader.stop();
        } else {
          this._uiLoader.stop();
          this.complaintTypeList.DataList.splice(0);
        }
      });
  }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.complaintSearchModel = new ComplaintTypeSearchModel();
    this.complaintTypeList = new DataTableModel<ComplaintTypeModel>();
    this.complaintTypeModelData = new ComplaintTypeModel();
    this.complaintSearchModel.Name = '';
    this.loadComplaintTypeList();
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
      this._complaintTypeService.deleteTypeById(id).subscribe(
        (response) => {
          if (response.Status == HttpStatus.Success) {
            this._sweetAlertService.deleteConfirmationSuccessAlert();
            this.loadComplaintTypeList();
          } else {
            this._sweetAlertService.deleteConfirmationFailedAlert();
          }
        },
        (error) => {
          this._sweetAlertService.deleteConfirmationFailedAlert(null, error);
        }
      );
    });
  }

  pageChanged(event: PageChangedEvent): void {
    const pageSize = 10;
    const currentPage = event.page;
    const length = pageSize;
    this.complaintSearchModel.page = currentPage;
    this.complaintSearchModel.page = (currentPage - 1) * pageSize;
    this.complaintSearchModel.pageSize = length;
    this.loadComplaintTypeList();
  }

  loadTableData() {
    this.complaintSearchModel.Name = this.complaintSearchModel.Name;
    this.loadComplaintTypeList();
  }

  onItemsPerPageChange(event) {
    this.complaintSearchModel.page = 1;
    this.pagination.selectPage(1);
    this.complaintSearchModel.pageSize = event.target.value;
    this.loadComplaintTypeList();
  }

  navigateToCreate() {
    this.route.navigate(['/complaint-type/create']);
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  //#endregion
}
