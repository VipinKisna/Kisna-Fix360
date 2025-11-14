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
  selector: 'app-user-readonly',
  templateUrl: 'user-readonly.component.html'
})
export class UserReadonlyComponent implements OnInit {

  //#region Fields

  userId: number;
  submitted: boolean;
  loadingButton: boolean;
  userFormGroup: UserFormModel;
  userModel: UserModel;
  _userRoleList: Array<SelectListItem>
  _userDetails: UserModel;
  @ViewChild('submitButton') submitButton: ElementRef<HTMLButtonElement>;
  departmentList: Array<SelectListItem> = new Array<SelectListItem>();
  storeList: Array<SelectListItem> = new Array<SelectListItem>();
  isStore: boolean;

  //#endregion

  //#region Constructor

  constructor(private _router: Router,
    private _route: ActivatedRoute,
    private _toastrService: ToastrAlertService,
    @Inject(USER_SERVICE) private _userService: UserInterface,
    private _uiLoader: NgxUiLoaderService,
    @Inject(PROBLEM_DEPT_SERVICE) private _problemDeptService: ProblemDeptService
  ) {
  }

  //#endregion

  //#region Properties

  get f() {
    return this.userFormGroup.controls;
  }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.userFormGroup = new UserFormModel();
    this._userDetails = new UserModel();
    this.loadData();
  };

  loadData() {
    this._route.queryParamMap.subscribe(parameters => {
      this.userId = parseInt(parameters.get('id'));
      if (!this.userId) {
        this._router.navigate(['user-management', 'users']);
        return;
      };
      this.getUserDetailsById();
    });
  }
  
  getUserDetailsById() {
    this._userService.getUserById(this.userId).subscribe(response => {
      if (response.Status == HttpStatus.Success) {
        this._userDetails = response?.Data;
        this.isStore = this._userDetails?.IsStore;
        this.storeList = response?.Data?.AvailableStores;
        this._userRoleList = response.Data?.AvailableUserRoles;
        this.userFormGroup.setControlValues(this._userDetails);

      }
    });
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
    this._userService.updateUser(model).subscribe(response => {
      if (response.Status != HttpStatus.Success) {
        this._uiLoader.stop();
        this.loadingButton = false;
        this.submitButton.nativeElement.disabled = false;
        this._toastrService.error(response.Message, 'ALERT.SWAL.ERROR.USER');
        return;
      }
      this._uiLoader.stop();
      this._toastrService.success(response.Message, "ALERT.SWAL.ERROR.USER");
      this._router.navigate(['user-management', 'users']);

    }, error => {
      this.loadingButton = false;
      this.submitButton.nativeElement.disabled = false;
      this._toastrService.error(error, 'ALERT.SWAL.ERROR.USER');
      this._uiLoader.stop();
    });
  }
  
  onMobileInput(event: any) {
    const input = event.target.value;
    event.target.value = input.replace(/\D/g, '');
  }

  navigateToUserEdit() {
    this._router.navigate(['/user-management/users/edit'], {
      queryParams: { id: this.userId }
    });
  }
  //#endregion

}
