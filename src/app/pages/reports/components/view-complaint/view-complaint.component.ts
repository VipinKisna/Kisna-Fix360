import { Component, Inject, OnInit } from "@angular/core";
import { BsModalService } from "ngx-bootstrap/modal";
import { HttpStatus } from "src/app/core/models/http-status";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { REPORT_SERVICE, ReportInterface } from '../../services/report.interface';
import { complaintSearchModel } from "../../model/complaint-search-model";
import { ComplaintModel } from "../../model/complaint-model";
import { NgxUiLoaderService } from "ngx-ui-loader";

@Component({
  selector: "app-view-complaint",
  templateUrl: "./view-complaint.component.html",
})
export class ViewComplaintComponent implements OnInit {

  //#region Fields

  _modelSubscription: Subscription;
  complaintDetails: ComplaintModel;
  userId: number;
  searchModel: complaintSearchModel = new complaintSearchModel();
  id: number;
  isStore: any;

  //#endregion

  //#region Constructor

  constructor(
    private route: ActivatedRoute,
    private _uiLoader: NgxUiLoaderService,
    @Inject(REPORT_SERVICE) private _reportService: ReportInterface,
    private modalService: BsModalService,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
    private _route: Router
  ) { }

  //#endregion

  //#region Properties

  get fileUrl(): string {
    let result = '';
    if (this.complaintDetails) {
      result = this.complaintDetails.AttachmentUrl;
    }
    return result;
  };

  //#endregion

  //#region Utilities

  private getComplaintDetails(id: number) {
    this._reportService.getComplaintViewById(id).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this.complaintDetails = response?.Data;
        this.userId = response?.Data?.UserId;
        this.isStore = response?.Data?.IsStore;
        this._uiLoader.stop();
      }
    });
  }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.searchModel = new complaintSearchModel();
    this.route.queryParams.subscribe(params => {
      this.id = +params['compaintId'];
      if (!this.id) return;

      this._uiLoader.start();
      this.getComplaintDetails(this.id);
    });
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  getPriorityClass(priority: number): string {
    switch (priority) {
      case 10:
        return 'badge badge-soft-danger rounded-5 font-size-10 px-2 py-1';
      case 20:
        return 'badge badge-soft-success rounded-5 font-size-10 px-2 py-1';
      case 30:
        return 'badge badge-soft-warning rounded-5 font-size-10 px-2 py-1';
      case 40:
        return 'badge badge-soft-secondary rounded-5 font-size-10 px-2 py-1';
      default:
        return '';
    }
  }

  getFileIcon(fileUrl: string): string {
    if (fileUrl) {
      const extension = fileUrl.split('.').pop()?.toLowerCase();
      switch (extension) {
        case 'pdf':
          return 'fas fa-file-pdf';    // PDF icon
        case 'jpg':
        case 'jpeg':
        case 'png':
          return 'fas fa-file-image';  // Image icon
        case 'doc':
        case 'docx':
          return 'fas fa-file-word';   // Word document icon
        case 'xls':
        case 'xlsx':
          return 'fas fa-file-excel';  // Excel icon
        default:
          return 'fas fa-file';        // Default file icon
      }
    }
    return 'fas fa-file';  // Default icon if no extension found
  }

  getStatusClass(status: number): string {
    switch (status) {
      case 10:
        return 'badge badge-soft-danger rounded-5 font-size-10 px-2 py-1';
      case 20:
        return 'badge badge-soft-success rounded-5 font-size-10 px-2 py-1';
      case 30:
        return 'badge badge-soft-warning rounded-5 font-size-10 px-2 py-1';
      default:
        return '';
    }
  }

  navigate() {
    this._route.navigate(['/reports']);
  }

  //#endregion
}
