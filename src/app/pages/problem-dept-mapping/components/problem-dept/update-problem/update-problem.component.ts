import { Component, Inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { PROBLEM_DEPT_SERVICE } from '../../../services/problem-dept.interface';
import { ProblemDeptService } from '../../../services/problem-dept.service';
import { ToastrService } from 'ngx-toastr';
import { HttpStatus } from 'src/app/core/models/http-status';
import { CreateProblem } from '../../../model/create-problem.model';
import { UpdateDeptProblemForm } from '../../../model/dept-problem-update-form.model';
import { SelectListItem } from 'src/app/core/models/select-list-item.model';

@Component({
  selector: 'app-update-problem',
  templateUrl: './update-problem.component.html',
  styleUrls: ['./update-problem.component.scss']
})
export class UpdateProblemComponent implements OnInit {

  //#region Fields

  id: number;
  submitted: boolean;
  timeValidateErrorL1: boolean;
  timeValidateErrorL2: boolean;
  timeValidateErrorL3: boolean;
  createProblem: CreateProblem;
  updateProblemForm: UpdateDeptProblemForm;
  _complaintProblemList: Array<SelectListItem> = new Array<SelectListItem>();
  _complaintDepartmentList: Array<SelectListItem> = new Array<SelectListItem>();
  _getUserDropdown: Array<SelectListItem> = new Array<SelectListItem>();

  //#endregion

  //#region Properties

  get f() {
    return this.updateProblemForm.controls;
  }

  //#endregion

  //#region Constructor

  constructor(private route: ActivatedRoute,
    private _router: Router,
    private _uiLoader: NgxUiLoaderService,
    private toaster: ToastrService,
    @Inject(PROBLEM_DEPT_SERVICE) private _problemDeptService: ProblemDeptService) { }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.updateProblemForm = new UpdateDeptProblemForm();
    this.createProblem = new CreateProblem();
    this.route.queryParams.subscribe(params => {
      this.id = +params['categoryId'];
      if (!this.id) return;
      this.getProblemById(this.id);
    });
  }

  navigate() {
    this._router.navigate(['/department-problem']);
  }

  getProblemById(id: number) {
    this._problemDeptService.getProblemDepartmentById(id).subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this._complaintProblemList = response.Data.AvailableCategories;
          this._complaintDepartmentList = response.Data.AvailableDepartments;
          this._getUserDropdown = response.Data.AvailableUserList;
          this.updateProblemForm.setFormData(response.Data);
        } else {
          this._complaintProblemList = [];
          this._complaintDepartmentList = [];
          this._getUserDropdown = [];
        }
      }
    );
  }

  clearTimeFlag() {
    this.timeValidateErrorL1 = false;
    this.timeValidateErrorL2 = false;
    this.timeValidateErrorL3 = false;
  }

  updateProblem() {
    this.submitted = true;
    this.timeValidateErrorL1 = false;
    this.timeValidateErrorL2 = false;
    this.timeValidateErrorL3 = false;

    if (this.updateProblemForm.invalid) {
      this.toaster.error("form is invalid");
      return;
    }
    this.createProblem = new CreateProblem();
    this.createProblem.CategoryId = parseInt(this.updateProblemForm.get("CategoryId").value);

    const departmentIds = this.updateProblemForm.get("departmentid").value;
    if (Array.isArray(departmentIds)) {
      this.createProblem.DepartmentIdList = departmentIds.map(id => parseInt(id, 10));
    } else {
      this.createProblem.DepartmentIdList = [];
    };
    this.createProblem.EsclationUser1 = this.updateProblemForm.get("userIdOne").value;

    this.createProblem.TimeInHoursLevel1 = parseInt(this.updateProblemForm.get("userTimeOne").value);

    this.createProblem.EsclationUser2 = this.updateProblemForm.get("userIdTwo").value;

    this.createProblem.TimeInHoursLevel2 = parseInt(this.updateProblemForm.get("userTimeTwo").value);
    let model = this.createProblem;
    //chcking time validation
    let userTimeOne = model.TimeInHoursLevel1;
    let userTimeTwo = model.TimeInHoursLevel2;
    let userTimeThree = model.TimeInHoursLevel3;

    if (userTimeOne >= userTimeTwo) {
      this.timeValidateErrorL2 = true;
      return;
    }
    this._uiLoader.start();
    this._problemDeptService.createProblemDepartmentMapping(this.createProblem).subscribe(
      (response) => {
        if (response.Status == HttpStatus.Success) {
          this.toaster.success(response.Message, "success");
          this.navigate();
          this.submitted = false;
          this._uiLoader.stop();
        } else {
          this.submitted = false;
          this.toaster.error(response.Message, "Failed");
        }
      },
      (error) => {
        this.submitted = false;
        this._uiLoader.stop();
      }
    );
  }

  getUsersByDepartment(department: any) {
    let departmentIds = [];
    if (department.length > 0) {
      departmentIds.push(department.map((id) => id.Value));
      const departmentIdsString = departmentIds.join(",");
      this.updateProblemForm.get("userIdOne").setValue("");
      this.updateProblemForm.get("userIdTwo").setValue("");
      this.getUserByDeparment(departmentIdsString);
    } else {
      this.getUserByDeparment("0");
      this.updateProblemForm.get("userIdOne").setValue("");
      this.updateProblemForm.get("userIdTwo").setValue("");
    }
  }

  getUserByDeparment(departmentIds: string) {
    this._problemDeptService.getUserByDeparment(departmentIds).subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {
          this._getUserDropdown = res?.Data;
        } else {
          this._getUserDropdown = res?.Data;
          this.toaster.error(res.Message);
        }
      },
      (error) => {
        this.toaster.error(error);
      }
    );
  }

  preventDecimalEscalation(event: KeyboardEvent): void {
    if (event.key === '.' || event.key === ',') {
      event.preventDefault();
    }

    let checkFirstEnterZero = this.updateProblemForm.get("userTimeOne").value;
    const digitsArray = checkFirstEnterZero?.toString().split('').map(Number);

    if (event.key === "0" && digitsArray[0] === 0) {
      event.preventDefault();
    }
  }

  //#endregion
}
