import { Component, Inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PROBLEM_DEPT_SERVICE } from '../../../services/problem-dept.interface';
import { ProblemDeptService } from '../../../services/problem-dept.service';
import { CreateProblem } from '../../../model/create-problem.model';
import { HttpStatus } from 'src/app/core/models/http-status';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { CreateDeptFormModel } from '../../../model/dept-problem-form.model';
import { SelectListItem } from 'src/app/core/models/select-list-item.model';

@Component({
  selector: "app-create-problem",
  templateUrl: "./create-problem.component.html",
  styleUrls: ["./create-problem.component.scss"],
})
export class CreateProblemComponent implements OnInit {

  //#region Fields

  categoryId: number;
  submitted: boolean = false;
  timeValidateErrorL1: boolean;
  timeValidateErrorL2: boolean;
  timeValidateErrorL3: boolean;
  createProblemForm: CreateDeptFormModel;
  _getUserDropdown: Array<SelectListItem> = new Array<SelectListItem>();
  _complaintProblemList: Array<SelectListItem> = new Array<SelectListItem>();
  _complaintDepartmentList: Array<SelectListItem> = new Array<SelectListItem>();

  //#endregion

  //#region Properties

  get f() {
    return this.createProblemForm.controls;
  }

  //#endregion

  //#region Utilities

  private getDropdownListData() {
    this._problemDeptService.getDropdownList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this._complaintProblemList = response.Data.AvailableCategories;
          this._complaintDepartmentList = response.Data.AvailableDepartments;
        } else {
          this._complaintProblemList = [];
          this._complaintDepartmentList = [];
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }

  //#endregion

  //#region Constructor

  constructor(
    private _router: Router,
    private route: ActivatedRoute,
    private _uiLoader: NgxUiLoaderService,
    private toaster: ToastrService,
    @Inject(PROBLEM_DEPT_SERVICE)
    private _problemDeptService: ProblemDeptService
  ) { }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.createProblemForm = new CreateDeptFormModel();
    this.getDropdownListData();
  }

  navigate() {
    this._router.navigate(["/department-problem"]);
  }

  clearTimeFlag() {
    this.timeValidateErrorL1 = false;
    this.timeValidateErrorL2 = false;
    this.timeValidateErrorL3 = false;
  }

  saveProblem() {
    this.submitted = true;
    this.timeValidateErrorL1 = false;
    this.timeValidateErrorL2 = false;
    this.timeValidateErrorL3 = false;
    if (this.createProblemForm.invalid) {
      this.toaster.error("form is invalid");
      return;
    }

    let model = this.createProblemForm.getFormData();
    //chcking time validation
    let userTimeOne = model.userTimeOne;
    let userTimeTwo = model.userTimeTwo;

    if (userTimeOne >= userTimeTwo) {
      this.timeValidateErrorL2 = true;
      return;
    }

    //end time validation
    let createProblem = new CreateProblem();
    createProblem.CategoryId = model.problemid;
    createProblem.DepartmentIdList = model.departmentid;
    createProblem.EsclationUser1 = model.userIdOne;
    createProblem.TimeInHoursLevel1 = model.userTimeOne;
    createProblem.EsclationUser2 = model.userIdTwo;
    createProblem.TimeInHoursLevel2 = model.userTimeTwo;
    createProblem.EsclationUser3 = model.userIdThree;
    createProblem.TimeInHoursLevel3 = model.userTimeThree;
    this._uiLoader.start();

    this._problemDeptService.createProblemDepartmentMapping(createProblem).subscribe(
      (response) => {
        if (response.Status == HttpStatus.Success) {
          this.toaster.success(response.Message, "success");
          this.submitted = false;
          this.navigate();
          this._uiLoader.stop();
        } else {
          this._uiLoader.stop();
          this.submitted = false;
          this.toaster.error(response.Message, "Failed");
        }
      },
      (error) => {
        this._uiLoader.stop();
        console.log(error);
      }
    );
  }

  getProblemById(id: number) {
    this._problemDeptService.getProblemDepartmentById(id).subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.createProblemForm.setFormData(response?.Data);
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }

  getUsersByDepartment(department: any) {
    let departmentIds = [];
    if (department.length > 0) {

      departmentIds.push(department.map((id) => id.Value));
      const departmentIdsString = departmentIds.join(",");
      this.createProblemForm.get("userIdOne").setValue("");
      this.createProblemForm.get("userIdTwo").setValue("");
      this.getUserByDeparment(departmentIdsString);
    } else {
      this.getUserByDeparment("0");
      this.createProblemForm.get("userIdOne").setValue("");
      this.createProblemForm.get("userIdTwo").setValue("");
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
    if (event.key === "." || event.key === ",") {
      event.preventDefault();
    }

    let checkFirstEnterZero = this.createProblemForm.get("userTimeOne").value;
    const digitsArray = checkFirstEnterZero?.toString().split('').map(Number);

    if (event.key === "0" && digitsArray[0] === 0) {
      event.preventDefault();
    }
  }

  //#endregion
}
