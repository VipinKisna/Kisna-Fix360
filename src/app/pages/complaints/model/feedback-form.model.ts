import { FormControl, FormGroup, Validators } from "@angular/forms";

export class FeedbackFormModel extends FormGroup {

    //#region Fields

    attachmentFile: File;
    attachmentFileUrl: string;

    //#endregion

    //#region Constructor

    constructor() {
        super({
            id: new FormControl(''),
            ClassificationId: new FormControl(194, [Validators.required]),
            ClassificationHeadId: new FormControl(205, [Validators.required, Validators.min(1)]),
            ClassificationSubHeadId: new FormControl(206, [Validators.min(1)]),
            Description: new FormControl('test', [Validators.required]),
            Priority: new FormControl(10, [Validators.required, Validators.min(1)]),
            Feedback: new FormControl(''),
            Bag: new FormControl('', []),
            IGI: new FormControl('', []),
            bill: new FormControl('', []),
            FeedbackRank: new FormControl(0, [Validators.required, Validators.min(1)]),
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
        formData.set('ClassificationId', this.get('ClassificationId').value);
        formData.set('ClassificationHeadId', this.get('ClassificationHeadId')?.value);
        formData.set('ClassificationSubHeadId', this.get('ClassificationSubHeadId').value);
        formData.set('Description', this.get('Description').value);
        formData.set('Priority', this.get('Priority').value);
        formData.set('Feedback', this.get('Feedback').value);
        formData.set('FeedbackRank', this.get('FeedbackRank').value);
        formData.set('  ', this.get('Status').value);
        formData.set('Bag', this.get('Bag').value);
        formData.set('IGI', this.get('IGI').value);
        formData.set('bill', this.get('bill').value);
        formData.set('AdminDescription', this.get('AdminDescription').value);
        if (this.attachmentFile) {
            formData.set('Attachment', this.attachmentFile, this.attachmentFile.name);
        }
        return formData;
    }
    //#endregion
}
