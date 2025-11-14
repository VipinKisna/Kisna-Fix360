import { FormControl, FormGroup, Validators } from "@angular/forms";
import { ComplaintList } from "./complaint-response-model";

export class ComplaintFormModel extends FormGroup {

  //#region Fields

  attachmentFile: File[] = [];
  attachmentFileUrl: string;
  closedAttachmentFile: File[] = [];

  //#endregion

  //#region Constructor

  constructor() {
    super({
      id: new FormControl(""),
      ClassificationId: new FormControl("", [Validators.required]),
      ClassificationHeadId: new FormControl("", [
        Validators.required,
        Validators.min(1),
      ]),
      ClassificationSubHeadId: new FormControl("", [Validators.min(1)]),
      Description: new FormControl("", [Validators.required]),
      Priority: new FormControl("", [Validators.required, Validators.min(1)]),
      Feedback: new FormControl(""),
      Bag: new FormControl("", []),
      IGI: new FormControl("", []),
      bill: new FormControl("", []),
      FeedbackRank: new FormControl(0),
      Status: new FormControl(10),
      Number: new FormControl(10),
      Attachment: new FormControl(""),
      ClosedAttachment: new FormControl(""),
      AdminDescription: new FormControl(""),
      ReopenRemark: new FormControl(""),
    });
  }

  //#endregion

  //#region Methods

  getFormData(): FormData {
    let formData = new FormData();
    let id = parseInt(this.get("id").value);
    if (id) {
      formData.set("Id", this.get("id").value);
    }
    formData.set("ClassificationId", this.get("ClassificationId").value);
    formData.set(
      "ClassificationHeadId",
      this.get("ClassificationHeadId")?.value ?? 0);
    formData.set(
      "ClassificationSubHeadId",
      this.get("ClassificationSubHeadId").value
    );
    formData.set("Description", this.get("Description").value);
    formData.set("Priority", this.get("Priority").value);
    formData.set("Status", this.get("Status").value);
    formData.set("Feedback", this.get("Feedback").value);
    formData.set("FeedbackRank", this.get("FeedbackRank").value);
    formData.set("Number", this.get("Number").value);
    formData.set("Bag", this.get("Bag").value);
    formData.set("IGI", this.get("IGI").value);
    formData.set("bill", this.get("bill").value);
    formData.set("AdminDescription", this.get("AdminDescription").value);
    formData.set("ReopenRemark", this.get("ReopenRemark").value);

    // Handling multiple files
    if (this.attachmentFile && this.attachmentFile.length > 0) {
      this.attachmentFile.forEach((file) => {
        formData.append("Attachment", file, file.name);
      });
    }
    // closed multiple files
    if (this.closedAttachmentFile && this.closedAttachmentFile.length > 0) {
      this.closedAttachmentFile.forEach((file) => {
        formData.append("ClosedByAdmin", file, file.name);
      });
    }
    return formData;
  }

  setControlValues(model: ComplaintList) {
    this.get("id").setValue(model?.Id);
    this.get("ClassificationId").setValue(model?.ClassificationId);
    this.get("Priority").setValue(model?.Priority?.toString());
    this.get("Feedback").setValue(model?.Feedback);
    this.get("FeedbackRank").setValue(model.FeedbackRank);
    this.get("ClassificationHeadId").setValue(
      model?.ClassificationHeadId?.toString()
    );
    this.get("ClassificationSubHeadId").setValue(model?.ClassificationSubHeadId?.toString() ?? 0);
    this.get("Description").setValue(model?.Description);
    this.get("Status").setValue(model?.Status.toString());
    this.get("Number").setValue(model?.Number);
    this.get("Bag").setValue(model?.Bag);
    this.get("IGI").setValue(model?.IGI);
    this.get("bill").setValue(model?.bill);
    this.get("AdminDescription").setValue(model?.AdminDescription);
    this.get("ReopenRemark").setValue(model?.ReopenRemark);
    // this.get('UserId').setValue(model.UserId);
  }

  makeAllReadonly(model: ComplaintList) {
    this.get("id").disable();
    this.get("ClassificationId").disable();
    this.get("Feedback").disable();
    this.get("FeedbackRank").disable();
    this.get("ClassificationHeadId").disable();
    this.get("ClassificationSubHeadId").disable();
    this.get("Description").disable();
    this.get("Number").disable();
    this.get("Bag").disable();
    this.get("IGI").disable();
    this.get("bill").disable();
    this.get("Attachment").disable();
  }

  setStatusValidator() {
    this.get('Status').setValidators([Validators.min(1)]);
  }

  //#endregion
}
