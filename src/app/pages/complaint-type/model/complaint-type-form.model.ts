import { FormControl, FormGroup, Validators } from "@angular/forms";
import { ComplaintTypeUpsertModel } from "./complaint-type-upsert.model";

export class ComplaintTypeFormModel extends FormGroup {
    constructor() {
        super({
            Id: new FormControl(0),
            Name: new FormControl('', [Validators.required]),
            ParentCategoryId: new FormControl(0),
            Active: new FormControl(false)
        })
    }

    getFormData(): ComplaintTypeUpsertModel {
        let complaintTypeModel = new ComplaintTypeUpsertModel();
        complaintTypeModel.Id = this.get('Id')?.value;
        complaintTypeModel.Name = this.get('Name')?.value.trimStart().trimEnd();
        complaintTypeModel.ParentCategoryId = this.get('ParentCategoryId')?.value ? parseInt(this.get('ParentCategoryId')?.value) : 0;
        complaintTypeModel.Active = this.get('Active')?.value;
        return complaintTypeModel;
    }
    setFormData(model: ComplaintTypeUpsertModel) {
        this.get('Id')?.setValue(model.Id);
        this.get('Name')?.setValue(model.Name);
        this.get('ParentCategoryId')?.setValue(model.ParentCategoryId.toString());
        this.get('Active')?.setValue(model.Active);
    }
}