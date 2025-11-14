import { saveAs } from "file-saver";
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Component, Inject, OnInit, ViewChild } from "@angular/core";
import { UserInterface, USER_SERVICE } from "../../services/user.interface";
import { PageChangedEvent, PaginationComponent } from "ngx-bootstrap/pagination";
import { UserSearchModel } from "../../models/user-search.model";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { UserModel } from "../../models/user.model";
import { HttpStatus } from "src/app/core/models/http-status";
import { SweetAlertService } from 'src/app/shared/ui/services/sweet-alert.service';
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from 'src/app/core/services/user-auth.interface';

@Component({
  selector: "app-user",
  templateUrl: "user-list.component.html",
  styleUrls: ["./user-list.component.css"],
})
export class UserListComponent implements OnInit {

  //#region Fields

  searchTerm: any;
  currentUser: any;
  breadCrumbItems: any;
  currentPage: number = 0;
  itemsPerPage: number = 5;
  loadingXMLButton: Boolean = false;
  searchModel: UserSearchModel;
  userDataTableList: DataTableModel<UserModel>;
  @ViewChild("pagination") pagination: PaginationComponent;

  //#endregion

  //#region Constructor

  constructor(
    @Inject(USER_SERVICE) private _userService: UserInterface,
    private _uiLoader: NgxUiLoaderService,
    private _sweetAlertService: SweetAlertService,
    private toaster: ToastrService,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface
  ) { }

  //#endregion

  //#region Methods

  private loadPaginatedUserList(searchModel) {
    this._uiLoader.start();
    this._userService.getAllPagedUser(searchModel)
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

  ngOnInit(): void {
    this.searchModel = new UserSearchModel();
    this.userDataTableList = new DataTableModel<UserModel>();
    this._uiLoader.start()
    this.loadPaginatedUserList(this.searchModel);

  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  pageChanged(event: PageChangedEvent): void {
    const pageSize = 10;
    const currentPage = event.page;
    const length = pageSize;
    this.searchModel.page = currentPage;
    this.searchModel.page = (currentPage - 1) * pageSize;
    this.searchModel.pageSize = length;
    this.loadPaginatedUserList(this.searchModel);
  }

  exportUsers() {
    this.loadingXMLButton = true;
    this._userService.exportUsers(this.searchModel).subscribe({
      next: (response) => {
        saveAs(response, "users.xlsx");
      },
      error: (err) => {
        this.toaster.error(err.Message);
      },
      complete: () => {
        this.loadingXMLButton = false;
      }
    });
  }

  onSearchChange(searchTerm: string) {
    if (searchTerm) {
      this.searchModel.Search = searchTerm.trim();
      this.loadPaginatedUserList(this.searchModel);
    }
  }

  deleteUser(id: number, roleName: String) {
    if (!id) {
      return;
    } else if (roleName == "Administrators") {
      this.toaster.error("Administrator accounts cannot be deleted.");
      return;
    }


    //show confirmation popup
    this._sweetAlertService.deleteConfirmationAlert().then((result) => {
      if (!result.value) {
        return;
      }
      //delete the record
      this._uiLoader.start();
      this._userService.deleteUserById(id).subscribe(
        (response) => {
          if (response.Status == HttpStatus.Success) {
            this._uiLoader.stop();
            this._sweetAlertService.deleteConfirmationSuccessAlert();
            this.loadPaginatedUserList(this.searchModel);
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
    this.searchModel.page = 1;
    this.pagination.selectPage(1);
    this.searchModel.pageSize = event.target.value;
    this.loadPaginatedUserList(this.searchModel);
  }

  //#endregion
}
