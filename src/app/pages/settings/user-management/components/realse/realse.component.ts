import { Component, Inject, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { DataTableModel } from 'src/app/core/models/datatable.model';
import { HttpStatus } from 'src/app/core/models/http-status';
import { PageChangedEvent, PaginationComponent } from 'ngx-bootstrap/pagination';
import { ReleaseVersionModal } from '../../models/release-version-modal';
import { ReleaseVersionSearchModal } from '../../models/realse-version-search-modal';
import { UserInterface, USER_SERVICE } from '../../services/user.interface';

@Component({
  selector: 'app-realse',
  templateUrl: './realse.component.html',
  styleUrls: ['./realse.component.scss'],
})
export class RealseComponent implements OnInit {

  //#region Fields

  breadCrumbItems: any;
  releaseVersionList: DataTableModel<ReleaseVersionModal>;
  searchModel: ReleaseVersionSearchModal = new ReleaseVersionSearchModal();
  modalRef: any;
  createUserForm: any;
  releaseVersionModal: ReleaseVersionModal;
  @ViewChild("pagination") pagination: PaginationComponent;
  _modelSubscription: any;

  //#endregion

  //#region Constructor

  constructor(
    private _uiLoader: NgxUiLoaderService, private fb: FormBuilder,
    private modalService: BsModalService, private toaster: ToastrService,
    @Inject(USER_SERVICE) private _userService: UserInterface
  ) { }

  //#endregion

  //#region Utilities

  private loadPaginatedUserRoleList(searchModel) {
    // this._uiLoader.start();
    this._userService.getReleaseVersion(this.searchModel)
      .subscribe((response) => {
        this.releaseVersionList.RecordsTotal = response?.Data?.RecordsTotal;
        this.releaseVersionList.DataList = response?.Data?.Data;
        this._uiLoader.stop();
        this.releaseVersionList.StartIndex =
          (this.searchModel.page - 1) * this.searchModel.pageSize + 1;
        this.releaseVersionList.EndIndex =
          (this.searchModel.page - 1) * this.searchModel.pageSize +
          this.searchModel.pageSize;
        if (
          this.releaseVersionList.EndIndex >
          this.releaseVersionList.RecordsTotal
        ) {
          this.releaseVersionList.EndIndex =
            this.releaseVersionList.RecordsTotal;
        }
        if (response.Status === HttpStatus.Success) {
          this.releaseVersionList.DataList = response.Data.Data;
          this._uiLoader.stop();
        } else {
          this._uiLoader.stop();
          this.releaseVersionList.DataList.splice(0);
        }
      });
  }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.createUserForm = this.fb.group({
      Id: [],
      Version: ["", [Validators.required]],
      ReleaseNote: ["", [Validators.required]],
      ReleaseDate: ["", [Validators.required]],
    });
    this.releaseVersionList = new DataTableModel<ReleaseVersionModal>();
    this.loadPaginatedUserRoleList(this.searchModel);
  }

  openCreateModel(createUserModal: TemplateRef<any>) {
    this.createUserForm.reset();
    this.modalRef = this.modalService.show(createUserModal, {
      backdrop: 'static',
      keyboard: false,
      class: 'modal-dialog-centered'
    });
  }

  onSubmit() {
    if (this.createUserForm.invalid) {
      this.toaster.error("form is invalid");
      return;
    }
    this.releaseVersionModal = new ReleaseVersionModal();
    this.releaseVersionModal.Version = this.createUserForm.get("Version").value ? this.createUserForm.get("Version").value : false;
    this.releaseVersionModal.ReleaseDate = this.createUserForm.get("ReleaseDate").value ? this.createUserForm.get("ReleaseDate").value : false;
    this.releaseVersionModal.ReleaseNote = this.createUserForm.get("ReleaseNote").value;
    this._uiLoader.start();
    this._userService.createReleaseVersion(this.releaseVersionModal).subscribe(
      (response) => {
        if (response.Status == HttpStatus.Success) {
          this.loadPaginatedUserRoleList(this.searchModel);
          this.toaster.success(response.Message, "success");
          this._uiLoader.stop();
          this.modalRef.hide()
        } else {
          this._uiLoader.stop();
          this.toaster.success(response.Message, "Failed");
        }
      },
      (error) => {
        this._uiLoader.stop();
      }
    );
  }

  pageChanged(event: PageChangedEvent): void {
    const pageSize = 10;
    const currentPage = event.page;
    const length = pageSize;
    this.searchModel.page = currentPage;
    this.searchModel.page = (currentPage - 1) * pageSize;
    this.searchModel.pageSize = length;
    this.loadPaginatedUserRoleList(this.searchModel);
  }

  onItemsPerPageChange(event) {
    this.searchModel.page = 1;
    this.searchModel.pageSize = event.target.value;
    if (this.pagination) {
      this.pagination.selectPage(1);
    }
    this.loadPaginatedUserRoleList(this.searchModel);
  }

  //#endregion

}
