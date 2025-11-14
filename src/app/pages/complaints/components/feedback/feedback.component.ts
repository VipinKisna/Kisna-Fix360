import { Component, Inject, OnInit } from "@angular/core";
import { BsModalService } from "ngx-bootstrap/modal";
import { COMPLAINT_SERVICE, ComplaintInterface } from "../../services/complaints.interface";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { HttpStatus } from "src/app/core/models/http-status";
import { FeedbackFormModel } from "../../model/feedback-form.model";

@Component({
  selector: "app-feedback",
  templateUrl: "./feedback.component.html",
  styleUrls: ["./feedback.component.scss"],
})
export class FeedbackComponent implements OnInit {

  //#region Fields

  feedbackFormModel: FeedbackFormModel;
  complaintId: number = 0;
  submitted: boolean;

  //#endregion

  //#region Constructor

  constructor(
    private _uiLoader: NgxUiLoaderService,
    private _toastrService: ToastrAlertService,
    @Inject(COMPLAINT_SERVICE) private _groupService: ComplaintInterface,
    private modalService: BsModalService,
  ) { }

  //#endregion

  //#region Properties

  get f() {
    return this.feedbackFormModel.controls;
  }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.feedbackFormModel = new FeedbackFormModel();
  }

  onSubmit() {
    this.submitted = true;
    if (this.feedbackFormModel.invalid) {
      return;
    }

    let model = this.feedbackFormModel.getFormData();
    model.append('Id', this.complaintId.toString());
    this._uiLoader.start();

    this._groupService.addFeedback(model).subscribe(response => {
      if (response.Status != HttpStatus.Success) {
        this._toastrService.error(response.Message, 'Feedback');
        return;
      }
      this._toastrService.success(response.Message, 'Feedback');
      this._uiLoader.stop();
      this.closeModel();
    }, error => {
      this._uiLoader.stop();
      this._toastrService.error(error, 'Feedback');
    });
  }

  closeModel() {
    this.modalService.hide();
  }

  //#endregion
}
