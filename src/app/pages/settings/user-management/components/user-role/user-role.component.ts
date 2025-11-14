import { ToastrService } from 'ngx-toastr';
import { Component, Inject, TemplateRef, ViewChild } from '@angular/core';
import { PageChangedEvent, PaginationComponent } from 'ngx-bootstrap/pagination';
import { UserSearchModel } from '../../models/user-search.model';
import { DataTableModel } from 'src/app/core/models/datatable.model';
import { UserRoleModel } from '../../models/user-role';
import { HttpStatus } from 'src/app/core/models/http-status';
import { UserInterface, USER_SERVICE } from '../../services/user.interface';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from 'src/app/core/services/user-auth.interface';

@Component({
  selector: 'app-user-role',
  templateUrl: './user-role.component.html',
  styleUrls: ['./user-role.component.scss']
})
export class UserRoleComponent {

  //#region Fields

  breadCrumbItems: any;
  currentPage: number = 0;
  itemsPerPage: number = 5;
  loadingXMLButton: Boolean = false;
  searchModel: UserSearchModel;
  modalRef: BsModalRef;
  createUserForm: FormGroup;
  userDataTableList: DataTableModel<UserRoleModel>;
  @ViewChild("pagination") pagination: PaginationComponent;
  searchTerm: any;
  deleteUserId: number;
  UserRoleModel: UserRoleModel;

  //#endregion

  //#region Constructor

  constructor(
    @Inject(USER_SERVICE) private _userService: UserInterface,
    private _uiLoader: NgxUiLoaderService, private fb: FormBuilder,
    private modalService: BsModalService, private toaster: ToastrService,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
  ) { }

  //#endregion

  //#region Utilities

  private loadPaginatedUserRoleList(searchModel) {
    this._uiLoader.start();
    this._userService.getUserRoles(searchModel)
      .subscribe((response) => {
        this.userDataTableList.RecordsTotal = response?.Data?.RecordsTotal;
        this.userDataTableList.DataList = response?.Data?.Data;
        this._uiLoader.stop();
        this.userDataTableList.StartIndex =
          (this.searchModel.page - 1) * this.searchModel.pageSize + 1;
        this.userDataTableList.EndIndex =
          (this.searchModel.page - 1) * this.searchModel.pageSize +
          this.searchModel.pageSize;
        if (
          this.userDataTableList.EndIndex >
          this.userDataTableList.RecordsTotal
        ) {
          this.userDataTableList.EndIndex =
            this.userDataTableList.RecordsTotal;
        }
        if (response.Status === HttpStatus.Success) {
          this.userDataTableList.DataList = response.Data.Data;
          this._uiLoader.stop();
        } else {
          this._uiLoader.stop();
          this.userDataTableList.DataList.splice(0);
        }
      });
  }

  //#endregion

  //#region Methods


  ngOnInit(): void {
    this.createUserForm = this.fb.group({
      Id: [],
      Name: ["", [Validators.required]],
      Active: [Boolean],
    });
    this.searchModel = new UserSearchModel();
    this.userDataTableList = new DataTableModel<UserRoleModel>();
    this._uiLoader.start()
    this.loadPaginatedUserRoleList(this.searchModel);
  }

  onSearchChange(searchTerm: string) {
    if (searchTerm) {
      this.searchModel.Search = searchTerm.trim();
      this.loadPaginatedUserRoleList(this.searchModel);
    }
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

  openCreateModel(createUserModal: TemplateRef<any>) {
    this.createUserForm.reset();
    this.modalRef = this.modalService.show(createUserModal, {
      backdrop: 'static',
      keyboard: false,
      class: 'modal-dialog-centered'
    });
  }

  updateUser() {
    if (this.createUserForm.invalid) {
      this.toaster.error("form is invalid");
      return;
    }
    this.UserRoleModel = new UserRoleModel();
    this.UserRoleModel.Id = this.createUserForm.get("Id").value;
    this.UserRoleModel.Active = this.createUserForm.get("Active").value;
    this.UserRoleModel.Name = this.createUserForm.get("Name").value;

    this._userService.UpdateUserRole(this.UserRoleModel).subscribe(
      (response) => {
        if (response.Status == HttpStatus.Success) {
          this.toaster.success(response.Message, "success");
          this.modalRef.hide()
          this.loadPaginatedUserRoleList(this.searchModel)
        } else {
          this.toaster.error(response.Message, "Failed");
        }
      },
      (error) => {
        this.toaster.error(error, "Failed");
      }
    );
  }

  saveUser() {
    if (this.createUserForm.invalid) {
      this.toaster.error("form is invalid");
      return;
    }
    this.UserRoleModel = new UserRoleModel();
    this.UserRoleModel.Active = this.createUserForm.get("Active").value ? this.createUserForm.get("Active").value : false;
    this.UserRoleModel.Name = this.createUserForm.get("Name").value;
    this._uiLoader.start();
    this._userService.createUserRole(this.UserRoleModel).subscribe(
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

  editUser(editUserModal: TemplateRef<any>, id: number) {
    this.modalRef = this.modalService.show(editUserModal, {
      backdrop: 'static',
      keyboard: false,
      class: 'modal-dialog-centered'
    });
    this._uiLoader.start();
    this._userService.getUpdateUserRoleDetails(id).subscribe(
      (response) => {
        if (response.Status == HttpStatus.Success) {
          this.createUserForm.patchValue({
            Id: response.Data.Id,
            Name: response.Data.Name,
            Active: response.Data.Active,
          });
          this._uiLoader.stop();
        } else {
          this.toaster.error(response.Message, "Failed");
        }

      },
      (error) => {
        this.toaster.error(error.Message, "Failed");
        this._uiLoader.stop();
      }
    );
  }

  removeUser(removeItemModal: TemplateRef<any>, id: any) {
    this.deleteUserId = id;
    this.modalRef = this.modalService.show(removeItemModal, {
      backdrop: 'static',
      keyboard: false,
      class: 'modal-dialog-centered'
    });
  }

  confirmDelete() {
    this._uiLoader.start();
    this._userService.deleteUserRoleById(this.deleteUserId).subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.toaster.success(response.Message, "Deleted");
          this.modalRef.hide();
          this._uiLoader.stop();
          this.userDataTableList.DataList.splice(this.deleteUserId, 1);
          this.loadPaginatedUserRoleList(this.searchModel);
        } else {
          this.toaster.error(response.Message, "failed");
        }
      },
      (error) => {
        this._uiLoader.stop();
        this.toaster.error(error, "failed");
      }
    );
  }

  onItemsPerPageChange(event) {
    this.searchModel.page = 1;
    this.pagination.selectPage(1);
    this.searchModel.pageSize = event.target.value;
    this.loadPaginatedUserRoleList(this.searchModel);
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  //#endregion

}
