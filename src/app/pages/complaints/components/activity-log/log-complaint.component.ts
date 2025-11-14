import { Component, Inject, OnInit } from "@angular/core";
import { BsModalService } from "ngx-bootstrap/modal";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { HttpStatus } from "src/app/core/models/http-status";
import { ComplaintActivityModel } from "../../model/activity-response.model";
import { COMPLAINT_SERVICE, ComplaintInterface } from "../../services/complaints.interface";

@Component({
  selector: "app-activity-log",
  templateUrl: "./log-complaint.component.html",
  styleUrls: ["./log-complaint.component.scss"],
})
export class ActivityLogComponent implements OnInit {

  //#region Fields

  complaintId: number = 0;
  complaintResponseModel: Array<ComplaintActivityModel> = new Array<ComplaintActivityModel>();

  //#endregion

  //#region Constructor

  constructor(
    private _uiLoader: NgxUiLoaderService,
    private _toastrService: ToastrAlertService,
    @Inject(COMPLAINT_SERVICE) private _groupService: ComplaintInterface,
    private modalService: BsModalService,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
  ) { }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.getLogDetails();
  }


  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  getLogDetails() {
    this._uiLoader.start();
    this._groupService.getActivityLog(this.complaintId).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this._uiLoader.stop();
        this.complaintResponseModel = response?.Data;
      }
      else {
        this._uiLoader.stop();
        this.closeModel();
        this._toastrService.error(response.Message, 'Activity');
      }
    }, error => {
      this.closeModel();
      this._uiLoader.stop();
      this._toastrService.error('Something wrong', 'Activity');
    });
  }
  getStatusClass(status: number): string {
    switch (status) {
      case 10:
        return 'text-danger';
      case 20:
        return 'text-warning';
      case 30:
        return 'text-success';
      case 40:
        return 'text-primary';
      case 50:
        return 'text-muted';
      case 60:
        return 'text-info';
      default:
        return '';
    }
  }

  getDateClass(status: number): string {
    switch (status) {
      case 10://Open
        return 'badge bg-danger rounded-5 font-size-10 px-2 py-1';
      case 20://Asigned
        return 'badge bg-warning rounded-5 font-size-10 px-2 py-1';
      case 30://Closed
        return 'badge bg-success rounded-5 font-size-10 px-2 py-1';
      case 40://Feedback
        return 'badge bg-primary rounded-5 font-size-10 px-2 py-1';
      case 50://Reopend
        return 'badge bg-danger rounded-5 font-size-10 px-2 py-1';
      case 60://Transfer
        return 'badge bg-info rounded-5 font-size-10 px-2 py-1';
      default:
        return '';
    }
  }

  closeModel() {
    this.modalService.hide();
  }

  //#endregion
}
