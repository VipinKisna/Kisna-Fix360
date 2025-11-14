import { FormControl, FormGroup, Validators } from "@angular/forms";
import {  ProblemDeptResponseModel } from "./create-problem-dept.model";
export class UpdateDeptProblemForm extends FormGroup {
    constructor() {
        super({
            CategoryId: new FormControl(0),
            problemid: new FormControl('', [Validators.required]),
            departmentid: new FormControl([], [Validators.required, Validators.min(1)]),
            userIdOne: new FormControl('', [Validators.required, Validators.min(1)]),
            userIdTwo: new FormControl('', [Validators.required, Validators.min(1)]),
            userTimeOne: new FormControl('', [Validators.required,Validators.min(1)]),
            userTimeTwo: new FormControl('', [Validators.required,Validators.min(1)]),
        })
    }



    setFormData(model: ProblemDeptResponseModel) {
        this.get('CategoryId')?.setValue(model.CategoryId);
        this.get('problemid')?.setValue(model.Category);
        this.get('problemid')?.disable();
        const stringDepartmentIdList = model.DepartmentIdList.map(id => id.toString());
        this.get('departmentid')?.setValue(stringDepartmentIdList);
          this.get('userIdOne')?.setValue(model.EsclationUser1.map( userId=> userId.toString()));
        this.get('userIdTwo')?.setValue(model.EsclationUser2.map( userId=> userId.toString()));
        this.get('userTimeOne')?.setValue(model.TimeInHoursLevel1);
        this.get('userTimeTwo')?.setValue(model.TimeInHoursLevel2);
    }
}
