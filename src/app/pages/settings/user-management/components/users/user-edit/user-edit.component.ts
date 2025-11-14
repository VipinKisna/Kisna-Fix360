import { Component, ElementRef, Inject, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { UserInterface, USER_SERVICE } from "../../../services/user.interface";
import { UserFormModel } from "../../../models/user-form.model";
import { HttpStatus } from "src/app/core/models/http-status";
import { UserModel } from "../../../models/user.model";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { PROBLEM_DEPT_SERVICE } from "src/app/pages/problem-dept-mapping/services/problem-dept.interface";
import { ProblemDeptService } from "src/app/pages/problem-dept-mapping/services/problem-dept.service";

@Component({
  selector: "app-user-edit",
  templateUrl: "user-edit.component.html",
})
export class UserEditComponent implements OnInit {

  //#region Fields

  userId: number;
  submitted: boolean;
  loadingButton: boolean;
  userFormGroup: UserFormModel;
  _userRoleList: Array<SelectListItem>;
  _userDetails: UserModel;
  @ViewChild("submitButton") submitButton: ElementRef<HTMLButtonElement>;
  departmentList: Array<SelectListItem> = new Array<SelectListItem>();
  storeList: Array<SelectListItem> = new Array<SelectListItem>();
  supervisorList: Array<SelectListItem> = new Array<SelectListItem>();
  isSelectedStore: boolean;
  selectedStoreArray: string[] = [];
  selectedAOMArray: string[] = [];
  userRoleName: any;
  zoneName: string;
  isShowHead: boolean;
  address: string;
  isBackOfficeStore: boolean;
  storeName: string;
  isSupport: boolean = false;
  availableAomList: any;
  selectAOMIDs: any;

  //#endregion

  //#region Constructor

  constructor(
    private _router: Router,
    private _route: ActivatedRoute,
    private _toastrService: ToastrAlertService,
    @Inject(USER_SERVICE) private _userService: UserInterface,
    private _uiLoader: NgxUiLoaderService,
    @Inject(PROBLEM_DEPT_SERVICE)
    private _problemDeptService: ProblemDeptService
  ) { }

  //#endregion

  //#region Properties

  get f() {
    return this.userFormGroup.controls;
  }

  get userRoleSystemName() {
    return this._userDetails.userRoleSystemName;
  }

  get showDepartments(): boolean {
    let showElement = false;
    if (this.userRoleSystemName == 'Employee') {
      showElement = true;
    }
    return showElement;
  }

  get showStoreMultiselect(): boolean {
    let showElement = false;
    if (this.userRoleSystemName == 'Manager' || this.userRoleSystemName == 'AOM') {
      showElement = true;
    }
    return showElement;
  }
  get showAOMMultiselect(): boolean {
    let showElement = false;
    if (this.userRoleSystemName == 'Opration.Support') {
      showElement = true;
    }
    return showElement;
  }

  get showOperationHead() {
    let showElement = false;
    if (this.userRoleSystemName == 'Store') {
      showElement = true;
    }
    return showElement;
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
      }
    );
  }
  private getStoreList() {
    this._problemDeptService.getStoreList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.storeList = response.Data.AvailableDepartments;
        } else {
          this.storeList = [];
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }
 private loadData() {
    this._route.queryParamMap.subscribe((parameters) => {
      this.userId = parseInt(parameters.get("id"));
      if (!this.userId) {
        this._router.navigate(["user-management", "users"]);
        return;
      }
      this.getUserDetailsById();
    });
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
  //endregion

  //#region Methods

  ngOnInit(): void {
    this.userFormGroup = new UserFormModel();
    this._userDetails = new UserModel();
    this.getDepartmentList();
    this.getStoreList();
    this.loadData();
    this.getAomList();
    this.getSupervisorList();
  }

  getUserDetailsById() {
    this._uiLoader.start();
    this._userService.getUserById(this.userId).subscribe((response) => {
      if (response.Status == HttpStatus.Success) {
        this._userDetails = response.Data;
        this.storeList = response?.Data?.AvailableStores;
        this._userRoleList = response.Data?.AvailableUserRoles;
        this.userRoleName = response.Data?.UserRoleName;
        this.userFormGroup.setControlValues(this._userDetails);
        this._uiLoader.stop();

        if (this._userDetails.UserRoleIds && this._userDetails.UserRoleIds.length > 0) {
          let userRoleId = this._userDetails.UserRoleIds[0];

          let userRoleSystemName = this._userRoleList.find(r => r.Value == userRoleId.toString())?.SystemName;
          userRoleSystemName = userRoleSystemName ?? this._userDetails.UserRoleName;
          if (userRoleSystemName) {
            this._userDetails.userRoleSystemName = userRoleSystemName;
          }
          if (userRoleSystemName == 'Employee') {
            this.isShowHead = true;
          } else {
            this.isShowHead = false;
          }
          if (userRoleSystemName == 'Opration.Support') {
            this.isShowHead = true;
            this.isSupport = true;
          } else {
            this.isShowHead = false;
            this.isSupport = false;
          }

          if (
            userRoleSystemName == "Employee" ||
            userRoleSystemName == "Administrators" ||
            userRoleSystemName == "Opration.Support"
          ) {

            this.isBackOfficeStore = true;
            let store = this.storeList.find(
              (storeId) => storeId.Value == this._userDetails.StoreIds.toString()
            );
            this.storeName = store.Text ?? 'store not found';

          } else {
            this.isBackOfficeStore = false;
            this._uiLoader.stop();

          }

        }

        if (this.showStoreMultiselect) {
          this.selectedStoreArray = this._userDetails.StoreIds.map(s => s.toString());
        }

        let selectedStores = this.storeList.filter((store) =>
          this.selectedStoreArray.includes(store?.Value?.toString())
        );
        this.onStoreChange(selectedStores);
        
     
        this.selectedAOMArray = this._userDetails.AOMIds.map(s => s.toString());
        
        
        // let selectedAOMs = this.availableAomList.filter((aom) =>
        //   this.selectedAOMArray.includes(aom?.Value?.toString())
        // );
        // this.onAOMChange(selectedAOMs);

      }
    });
  }

  onStoreChange(event: any): void {
    this.zoneName = "";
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

  onAOMChange(event:any){
    this.selectAOMIDs.push(event);
  }
  
  onUserRoleChange(event) {
    let userRoleId = parseInt(this.userFormGroup.get("UserRoleId").value);
    if (userRoleId) {
      let userRole = this._userRoleList.find(r => r.Value == userRoleId.toString());
      if (userRole) {
        this._userDetails.userRoleSystemName = userRole.SystemName;

        //empty department ids
        if (
          userRole.SystemName == "Store" ||
          userRole.SystemName == "Employee" ||
          userRole.SystemName == "Administrators"
        ) {
          this.userFormGroup.get("DepartmentId").setValue("");
        }

        if(userRole.SystemName == "Opration.Support"){
          this.isSupport = true;
        }else{
          this.isSupport = false;
          this.userFormGroup.get("AOMIds").setValue("");
        }
        //empty operation head
        if (userRole.SystemName != "Store") {
          this.userFormGroup.get("OHId").setValue("");
        }

        if (userRole.SystemName == "Employee") {
          this.isShowHead = true;
        } else {
          this.isShowHead = false;
          this.userFormGroup.get("IsHead").setValue(false);
        }
        if (userRole.SystemName == "Employee" || userRole.SystemName == "Administrators" || userRole.SystemName == "Opration.Support" ) {
          this.isShowHead = true;
          this.isBackOfficeStore = true;
          this.userFormGroup.get('StoreId').setValue(event.BackOfficeStoreId.toString());

          let store = this.storeList.find(
            (storeId) => storeId.Value == event.BackOfficeStoreId.toString()
          );
          this.storeName = store?.Text ?? 'store not found';
        } else {
          this.userFormGroup.get('StoreId').setValue('');
          this.isBackOfficeStore = false;
        }
      }

    }
    else {
      this._userDetails.userRoleSystemName = '';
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
    this._userService.updateUser(model).subscribe(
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
        this.loadingButton = false;
        this.submitButton.nativeElement.disabled = false;
        this._toastrService.error(error, "ALERT.SWAL.ERROR.USER");
        this._uiLoader.stop();
      }
    );
  }

  onMobileInput(event: any) {
    const input = event.target.value;
    event.target.value = input.replace(/\D/g, "");
  }

  //#endregion
}
