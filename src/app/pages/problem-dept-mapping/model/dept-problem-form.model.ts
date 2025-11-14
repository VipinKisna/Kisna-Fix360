import { FormControl, FormGroup, Validators } from "@angular/forms";
import { ProblemDeptModel } from "./create-problem-dept.model";
export class CreateDeptFormModel extends FormGroup {
    constructor() {
        super({
            Id: new FormControl(0),
            problemid: new FormControl([], [Validators.required, Validators.min(1)]),
            departmentid: new FormControl([], [Validators.required, Validators.min(1)]),
            userIdOne: new FormControl([], [Validators.required, Validators.min(1)]),
            userIdTwo: new FormControl([], [Validators.required, Validators.min(1)]),
            userTimeOne: new FormControl('', [Validators.required, Validators.min(0)]),
            userTimeTwo: new FormControl('', [Validators.required, Validators.min(0)]),
        })
    }
    getFormData(): ProblemDeptModel {
        let problemDeptModel = new ProblemDeptModel();
        problemDeptModel.Id = this.get('Id')?.value;
        problemDeptModel.problemid = parseInt(this.get('problemid')?.value);
        const departmentIds = this.get("departmentid").value;
        if (Array.isArray(departmentIds)) {
            problemDeptModel.departmentid = departmentIds.map(id => parseInt(id, 10));
        } else {
            problemDeptModel.departmentid = [];
        };
        problemDeptModel.departmentid = this.get('departmentid')?.value;
        problemDeptModel.userIdOne = this.get('userIdOne')?.value ?? [];
        problemDeptModel.userIdTwo = this.get('userIdTwo')?.value ?? [];
        problemDeptModel.userTimeOne = parseInt(this.get('userTimeOne')?.value);
        problemDeptModel.userTimeTwo = parseInt(this.get('userTimeTwo')?.value);
        return problemDeptModel;
    }

    setFormData(model: ProblemDeptModel) {
        this.get('Id')?.setValue(model.Id);
        this.get('problemid')?.setValue(model.problemid);
        this.get('departmentid')?.setValue(model.departmentid);
        this.get('userIdOne')?.setValue(model.userIdOne);
        this.get('userIdTwo')?.setValue(model.userIdTwo);
        this.get('userTimeOne')?.setValue(model.userTimeOne);
        this.get('userTimeTwo')?.setValue(model.userTimeTwo);
    }
}
