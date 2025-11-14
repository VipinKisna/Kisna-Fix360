import { FormControl, FormGroup, Validators } from "@angular/forms";
import { TransferList } from "./transfer-response.model";

export class TransferFormModel extends FormGroup {

    //#region Fields

    attachmentFile: File;
    attachmentFileUrl: string;

    //#endregion

    //#region Constructor

    constructor() {
        super({
            id: new FormControl(''),
            ClassificationId: new FormControl('', [Validators.required]),
            ClassificationHeadId: new FormControl(0, [Validators.required, Validators.min(1)]),
            ClassificationSubHeadId: new FormControl(0, [Validators.min(1)]),
            TransperRemark: new FormControl('', [Validators.required]),
            Priority: new FormControl('', [Validators.required, Validators.min(1)]),
            Feedback: new FormControl(''),
            Bag: new FormControl('', []),
            IGI: new FormControl('', []),
            bill: new FormControl('', []),
            FeedbackRank: new FormControl(0),
            Status: new FormControl(10),
            Number: new FormControl(10),
            Attachment: new FormControl(''),
            AdminDescription: new FormControl(''),
        });
    }

    //#endregion

    //#region Methods

    getFormData(): FormData {
        let formData = new FormData();
        let id = parseInt(this.get('id').value);
        if (id) {
            formData.set('Id', this.get('id').value);
        }
        formData.set('ClassificationId', this.get('ClassificationId').value);
        formData.set('ClassificationHeadId', this.get('ClassificationHeadId')?.value);
        formData.set('ClassificationSubHeadId', this.get('ClassificationSubHeadId').value ?? 0);
        formData.set('TransperRemark', this.get('TransperRemark').value);
        formData.set('Priority', this.get('Priority').value);
        formData.set('Feedback', this.get('Feedback').value);
        formData.set('FeedbackRank', this.get('FeedbackRank').value);
        formData.set('Status', this.get('Status').value);
        formData.set('Number', this.get('Number').value);
        formData.set('Bag', this.get('Bag').value);
        formData.set('IGI', this.get('IGI').value);
        formData.set('bill', this.get('bill').value);
        formData.set('AdminDescription', this.get('AdminDescription').value);

        if (this.attachmentFile) {
            formData.set('Attachment', this.attachmentFile, this.attachmentFile.name);
        }
        return formData;
    }


    setControlValues(model: TransferList) {
        this.get('id').setValue(model.Id);
        this.get('ClassificationId').setValue(model.ClassificationId);
        this.get('Priority').setValue(model.Priority.toString());
        this.get('Feedback').setValue(model?.Feedback);
        this.get('FeedbackRank').setValue(model.FeedbackRank);
        this.get('ClassificationHeadId').setValue(model.ClassificationHeadId.toString());
        this.get('ClassificationSubHeadId').setValue(model.ClassificationSubHeadId ?? 0);
        this.get('TransperRemark').setValue(model.TransperRemark);
        this.get('Status').setValue(model.Status.toString());
        this.get('Number').setValue(model.Number);
        this.get('Bag').setValue(model.Bag);
        this.get('IGI').setValue(model.IGI);
        this.get('bill').setValue(model.bill);
        this.get('AdminDescription').setValue(model.AdminDescription);
        // this.get('UserId').setValue(model.UserId);
    }


    makeAllReadonly(model: TransferList) {
        this.get('id').disable();
        this.get('ClassificationId').disable();
        this.get('Priority').disable();
        this.get('Feedback').disable();
        this.get('FeedbackRank').disable();
        this.get('ClassificationHeadId').disable();
        this.get('ClassificationSubHeadId').disable();
        this.get('Description').disable();
        this.get('Status').setValue(model.Status.toString());
        this.get('Number').disable();
        this.get('Bag').disable();
        this.get('IGI').disable();
        this.get('bill').disable();
        this.get('Attachment').disable();

    }
    //#endregion
}
