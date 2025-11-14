import { Router } from "@angular/router";
import { UserInterface, USER_SERVICE } from "../../../services/user.interface";
import { UserFormModel } from "../../../models/user-form.model";
import { HttpStatus } from "src/app/core/models/http-status";
import { UserModel } from "../../../models/user.model";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { Component, ElementRef, Inject, OnInit, ViewChild } from "@angular/core";

@Component({
  selector: "app-user-create",
  templateUrl: "users-create.component.html",
})
export class UserCreateComponent implements OnInit {

  //#region Fields

  submitted: boolean;
  loadingButton: boolean;
  userFormGroup: UserFormModel;
  userModel: UserModel;
  userRoleList: Array<SelectListItem>;
  departmentList: Array<SelectListItem> = new Array<SelectListItem>();
  storeList: Array<SelectListItem> = new Array<SelectListItem>();
  supervisorList: Array<SelectListItem> = new Array<SelectListItem>();
  @ViewChild("submitButton") submitButton: ElementRef<HTMLButtonElement>;
  availableAomList: Array<SelectListItem> = new Array<SelectListItem>();
  isSelectedRoleManager: any;
  selectedRoleManagerId: any;
  selectedRoleEmployeeId: any;
  isSelectedStore: boolean;
  isShowHead: boolean;
  zoneName: string;
  address: string;
  isBackOfficeStore: boolean;
  storeName: string;
  selectedstore: SelectListItem;
  selectedAOMIds: any;
  isSupport: boolean = false;
  selectAOMIDs: any[] = [];

  //#endregion

  //#region Constructor

  constructor(
    private _router: Router,
    private _uiLoader: NgxUiLoaderService,
    private _toastrService: ToastrAlertService,
    @Inject(USER_SERVICE) private _userService: UserInterface
  ) { }

  //#endregion

  //#region Properties

  get f() {
    return this.userFormGroup.controls;
  }

  //#endregion

  //#region Utilities

  private getDepartmentList() {
    this._userService.getDepartmentDropdownList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.departmentList = response.Data;
        } else {
          this.departmentList = [];
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }

  private getSupervisorList() {
    this._userService.GetAvailableSupervisors().subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {
          this.supervisorList = res.Data;
        } else {
          this._toastrService.error(res.Message, "");
        }
      },
      (error) => {
        console.log(error);
        
      }
    );
  }

  private getStoreList() {
    this._userService.getStoreList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.storeList = response.Data;
        } else {
          this.storeList = [];
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }


  private getAomList() {
    this._userService.getAvailableAOMSelectList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.availableAomList = response.Data;
        } else {
          this.availableAomList = [];
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }
  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.userFormGroup = new UserFormModel();
    this.getUserRoleist();
    this.getDepartmentList();
    this.getStoreList();
    this.getSupervisorList();
    this.getAomList();
  }

  getUserRoleist() {
    this._userService.getUserRoleDropdownList().subscribe((response) => {
      if (response.Status == HttpStatus.Success) {
        this.userRoleList = response.Data;
      }
    });
  }

  onStoreChange(event: any): void {
    this.zoneName = '';
    if (Array.isArray(event)) {
      event.forEach((selectedValue: any) => {
        if (selectedValue.Zone) {
          if (this.zoneName) {
            this.zoneName += `, ${selectedValue.Zone}`;
          } else {
            this.zoneName = selectedValue.Zone;
          }
        }
      });

      // for address
      event.forEach((selectedValue: any) => {
        if (selectedValue.Address) {
          if (this.address) {
            this.address += `, ${selectedValue.Address}`;
          } else {
            this.address = selectedValue.Address;
          }
        }
      });
    } else {
      this.zoneName = event.Zone;
      this.address = event.Address;
    }
  }

  onAOMChange(event: any) {
    this.selectAOMIDs.push(event);
  }

  checkForStore(val: any) {
    this.userFormGroup.get("OHId").setValue("");

    if (val.SystemName == "Store") {
      this.isSelectedStore = true;
    } else {
      this.isSelectedStore = false;
    }
    if (val.SystemName == "Manager") {
      this.selectedRoleManagerId = val.Value;
    }
    else {
      this.selectedRoleManagerId = 0;
    }
    // store readOnly for Employee and Admin
    if (val.SystemName == "Employee" || val.SystemName == "Administrators" || val.SystemName == "Opration.Support") {
      this.selectedRoleManagerId = 0;
      this.userFormGroup.get('StoreId').setValue(val.BackOfficeStoreId.toString());
      this.isBackOfficeStore = true;
      this.selectedstore = this.storeList.find(storeId => storeId.Value == val.BackOfficeStoreId.toString());
      this.storeName = this.selectedstore?.Text ?? 'store not found';

    } else {
      this.userFormGroup.get('StoreId').setValue('');
      this.isBackOfficeStore = false;
    }

    if (val.SystemName == "Opration.Support") {
      this.isSupport = true;
    }
    else {
      this.isSupport = false;
    }

    if (val.SystemName == "Employee") {
      this.selectedRoleEmployeeId = val.Value;
      this.isShowHead = true;
    } else {
      this.selectedRoleEmployeeId = 0;
      this.isShowHead = false;
      this.userFormGroup.get("IsHead").setValue(false);
      this.userFormGroup.get("DepartmentId").setValue("");
    }

    if (val?.Value == 15) {
      this.userFormGroup.get("DepartmentId").setValue(0);
      this.userFormGroup.get("DepartmentId").disable();
    } else {
      this.userFormGroup.get("DepartmentId").setValue(0);
      this.userFormGroup.get("DepartmentId").enable();
    }
  }

  onSubmit() {
    this.submitted = true;
    if (this.userFormGroup.invalid) {
      return;
    }
    this.loadingButton = true;
    this.submitButton.nativeElement.disabled = true;
    let model = this.userFormGroup.getFormData();

    this._uiLoader.start();
    this._userService.createUser(model).subscribe(
      (response) => {
        if (response.Status != HttpStatus.Success) {
          this._uiLoader.stop();
          this.loadingButton = false;
          this.submitButton.nativeElement.disabled = false;
          this._toastrService.error(response.Message, "ALERT.SWAL.ERROR.USER");
          return;
        }
        this._uiLoader.stop();
        this._toastrService.success(response.Message, "ALERT.SWAL.ERROR.USER");
        this._router.navigate(["user-management", "users"]);
      },
      (error) => {
        this._uiLoader.stop();
        this.loadingButton = false;
        this.submitButton.nativeElement.disabled = false;
        this._toastrService.error(error, "ALERT.SWAL.ERROR.USER");
      }
    );
  }

  onMobileInput(event: any) {
    const input = event.target.value;
    event.target.value = input.replace(/\D/g, "");
  }

  //#endregion
}
