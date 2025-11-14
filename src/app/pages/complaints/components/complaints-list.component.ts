import { saveAs } from 'file-saver'
import { Component, Inject, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { HttpStatus } from "src/app/core/models/http-status";
import { PageChangedEvent, PaginationComponent } from "ngx-bootstrap/pagination";
import { ToastrService } from "ngx-toastr";
import { BsModalRef, BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { UserSearchModel } from "src/app/shared/models/user-search.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { COMPLAINT_SERVICE, ComplaintInterface } from "../services/complaints.interface";
import { ProviderList } from "../complaints-provider-registrar";
import { CreateComplaintComponent } from "./create-complaint/create-complaint.component";
import { Subscription } from "rxjs";
import { AllComplaintSearchModel } from "../model/all-complaint-search.model";
import { ComplaintList } from "../model/complaint-response-model";
import { UpdateComplaintComponent } from "./update-complaint/update-complaint.component";
import { SweetAlertService } from "src/app/shared/ui/services/sweet-alert.service";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { ActivatedRoute } from "@angular/router";
import { ActivityLogComponent } from "./activity-log/log-complaint.component";
import { FeedbackComponent } from "./feedback/feedback.component";
import { TranferComplaintComponent } from "./tranfer-complaint/tranfer-complaint.component";
import { DateFormatModel } from "src/app/core/models/date-format.model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { ComplaintFormModel } from "../model/complaint-form.model";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { KisnaLoaderService } from "src/app/core/services/kisna-loader.service";
import { Auth_SERVICE, AuthenticationInterface } from 'src/app/account/auth/services/auth.interface';
import { ComplaintSummaryModel } from 'src/app/pages/reports/model/complaint-summary.model';
import { ComplaintSearchModel } from '../model/complaint-search-model';
import { PERMISSIONS_SERVICE, UserPermissionsInterface } from 'src/app/shared/common/permissions/user-permissions.interface';

@Component({
  selector: "app-complaint-list",
  templateUrl: "./complaints-list.component.html",
  styleUrls: ["./complaints-list.component.scss"],
})
export class ComplaintListComponent implements OnInit {

  //#region Fields

  breadCrumbItems: Array<{}>;
  isStore: boolean = false;
  complaintSummaryModel: ComplaintSummaryModel;
  _storeList: Array<SelectListItem> = new Array<SelectListItem>();
  _complaintProblemList: Array<SelectListItem> = new Array<SelectListItem>();
  availableAomList: Array<SelectListItem> = new Array<SelectListItem>();
  availableStoreZoneList: Array<SelectListItem> = new Array<SelectListItem>();
  selectedFormDate: string = "";
  complaintSearchModel: ComplaintSearchModel = new ComplaintSearchModel();
  currentPage: number = 0;
  formattedEndDate: string;
  isLoading: boolean = false;
  allComplaintSearchModel: AllComplaintSearchModel;
  complaintList: DataTableModel<ComplaintList>;
  itemsPerPage: number = 10;
  formattedStartDate: string;
  loadingXMLButton: Boolean = false;
  selectedToDate: string = "";
  complaintDetails: ComplaintList;
  _typeList: Array<SelectListItem> = [];
  _categroyDropdownList: Array<SelectListItem> = [];
  complaintUpdateFormGroup: ComplaintFormModel;
  reopenremark: string;
  _priorityList = [
    { Value: "10", Text: "High" },
    { Value: "20", Text: "Medium" },
    { Value: "30", Text: "Low" },
  ];
  searchModel: UserSearchModel;
  modalRef: BsModalRef;
  @ViewChild("pagination") pagination: PaginationComponent;
  _modelSubscription: Subscription;
  activeTabIndex: number;
  deleteGroupId: number;
  searchTerm: string = "";
  minDate: Date = new Date();
  reportArray = [
    { TypeName: "Department-wise Report", Id: 1 },
    { TypeName: "Zone-wise Report", Id: 2 },
    { TypeName: "Priority-wise Report", Id: 3 },
    { TypeName: "Aom-wise Report", Id: 4 },
    { TypeName: "Complaints-wise Report", Id: 5 },
  ];
  submitted: boolean;
  currentUser: any;
  showMore: any[];
  isDisabled: boolean;

  //#endregion

  //#region Constructor

  constructor(
    @Inject(COMPLAINT_SERVICE)
    private _complaintService: ComplaintInterface,
    private toaster: ToastrService,
    private _uiLoader: NgxUiLoaderService,
    private modalService: BsModalService,
    @Inject(PERMISSIONS_SERVICE) private _userpermisions: UserPermissionsInterface,
    private _sweetAlertService: SweetAlertService,
    @Inject(USER_AUTHENTICATION_SERVICE)
    private _userAuthService: UserAuthInterface,
    private _router: ActivatedRoute,
    private _toastrService: ToastrAlertService,
    private loaderService: KisnaLoaderService,
    @Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface,
  ) { }

  //#endregion

  //#region  Properties

  get hasPermissions() {
    return this._userpermisions.getUserPermissions();
  }

  get fileUrl(): string {
    let result = "";
    if (this.complaintDetails) {
      result = this.complaintDetails.AttachmentUrl;
    }
    return result;
  }

  get f() {
    return this.complaintUpdateFormGroup.controls;
  }

  //#endregion

  //#region Utilities

  private checkRouteAndRemoveItem(): void {
    this._router.url.subscribe((urlSegments) => {
      var route = urlSegments.map(segment => segment.path).join('/');
      // Check if the route starts with "complaints" or contains it
      if (!route.startsWith('complaints')) {
        // If the route does not start with "complaints", remove the item
        localStorage.removeItem("searchNumberString");
      }
    });
  }

  private getStoreList() {
    this._complaintService.getStoreList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this._storeList = response.Data;
        } else {
          this._storeList = [];
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }

  private getZoneList() {
    this._complaintService.getStoreZoneList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.availableStoreZoneList = response.Data;
        } else {
          this.availableStoreZoneList = [];
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }

  private getAomList() {
    this._complaintService.getAvailableAOMSelectList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.availableAomList = response.Data;
        } else {
          this.availableAomList = [];
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }

  private getComplaintClarificationData() {
    this._complaintService
      .getAllComplaintsClarifications(this.complaintSearchModel)
      .subscribe((response) => {
        if (response.Status === HttpStatus.Success) {
          this._complaintProblemList = response.Data;
        }
      });
  }

  private exportDepartmentWiseReport() {
    this.loadingXMLButton = true;
    this._complaintService
      .exportDepartmentWiseReport(this.allComplaintSearchModel)
      .subscribe({
        next: (response) => {
          saveAs(response, "complaints.xlsx");
        },
        error: (err) => {
          this.toaster.error(err.Message);
        },
        complete: () => {
          this.loadingXMLButton = false;
        }
      });
  }

  private exportZoneWiseReport() {
    this.loadingXMLButton = true;
    this._complaintService
      .exportZoneWiseReport(this.allComplaintSearchModel)
      .subscribe({
        next: (response) => {
          saveAs(response, "complaints.xlsx");
        },
        error: (err) => {
          this.toaster.error(err.Message);
        },
        complete: () => {
          this.loadingXMLButton = false;
        }
      });
  }

  private exportPriorityWiseReport() {
    this.loadingXMLButton = true;
    this._complaintService
      .exportPriorityWiseReport(this.allComplaintSearchModel)
      .subscribe({
        next: (response) => {
          saveAs(response, "complaints.xlsx");
        },
        error: (err) => {
          this.toaster.error(err.Message);
        },
        complete: () => {
          this.loadingXMLButton = false;
        }
      });
  }

  private exportAomWiseReport() {
    this.loadingXMLButton = true;
    this._complaintService
      .exportAomWiseReport(this.allComplaintSearchModel)
      .subscribe({
        next: (response) => {
          saveAs(response, "complaints.xlsx");
        },
        error: (err) => {
          this.toaster.error(err.Message);
        },
        complete: () => {
          this.loadingXMLButton = false;
        }
      });
  }

  private exportComplaintsWiseXml() {
    this.loadingXMLButton = true;
    this._complaintService
      .exportAllComplaints(this.allComplaintSearchModel)
      .subscribe({
        next: (response) => {
          saveAs(response, "complaints.xlsx");
        },
        error: (err) => {
          this.toaster.error(err.Message);
        },
        complete: () => {
          this.loadingXMLButton = false;
        }
      });
  }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.searchModel = new UserSearchModel();
    this.allComplaintSearchModel = new AllComplaintSearchModel();
    this.complaintList = new DataTableModel<ComplaintList>();
    this.complaintUpdateFormGroup = new ComplaintFormModel();
    this.activeTabIndex = 10;
    this.allComplaintSearchModel.SearchComplaintStatus = 10;
    this.allComplaintSearchModel.SearchNumber =
      localStorage.getItem("searchNumberString") ?? "";
    this.allComplaintSearchModel.SearchStoreId = 0;
    this.allComplaintSearchModel.SearchClassificationId = 0;
    this.allComplaintSearchModel.SearchComplaintPriority = 0;
    this.currentUser = this.authenticationService.getCurrentuser();
    this.isStore = this.currentUser.IsStore;
    this.showMore = Array(this.complaintList.DataList.length).fill(false);
    this._router.queryParams.subscribe((params) => {
      const id = +params["statusId"];
      if (id) {
        this.allComplaintSearchModel.SearchComplaintStatus = id;
        this.activeTab(id);
      }
    });
    this.checkRouteAndRemoveItem()
    this.getStoreList();
    this.getComplaintClarificationData();
    this.loadComplaintList();
    this.getZoneList();
    this.getAomList();
  }

  removeUser(removeItemModal: TemplateRef<any>, id: any) {
    this.deleteGroupId = id;
    this.modalRef = this.modalService.show(removeItemModal, {
      backdrop: "static",
      keyboard: false,
      class: "modal-dialog-centered",
    });
  }

  formatDateInput(event: any): void {
    if (event && event.inputType != "deleteContentBackward") {
      const input = event.target;
      let value = input.value.replace(/\D/g, "");
      const formattedValue = DateFormatModel.insertHyphens(value);
      if (formattedValue) {
        input.value = formattedValue;
      }
    }
  }

  dateFormRangeChanged(selectedDates: Date): void {
    if (selectedDates) {
      const formattedStartDate =
        DateFormatModel.getFormDateFormat(selectedDates);
      this.minDate = new Date(formattedStartDate);
      this.formattedStartDate = formattedStartDate;
      this.allComplaintSearchModel.FromDate = this.formattedStartDate;
      this.allComplaintSearchModel.ToDate = "";
      this.selectedToDate = "";
    }
  }

  closeModel() {
    this.modalRef.hide();
    this.reopenremark = '';
  }

  onSearchChange(searchTerm: string) {
    if (!searchTerm) {
      this.loadComplaintList();
    }
  }

  centerDataModal() {
    let options: ModalOptions<CreateComplaintComponent> = {
      backdrop: "static",
      class: "modal-lg",
      providers: [ProviderList],
    };
    options.initialState = {};
    let modelRef = this.modalService.show(CreateComplaintComponent, options);
    this._modelSubscription?.unsubscribe();
    this._modelSubscription = modelRef.onHide.subscribe((data) => {
      this.loadComplaintList();
    });
  }

  openFeedback(complaintId: number) {
    let options: ModalOptions<FeedbackComponent> = {
      backdrop: "static",
      class: "modal-lg",
      providers: [ProviderList],
    };
    options.initialState = {
      complaintId: complaintId,
    };
    let modelRef = this.modalService.show(FeedbackComponent, options);
    this._modelSubscription?.unsubscribe();
    this._modelSubscription = modelRef.onHide.subscribe((data) => {
      this.loadComplaintList();
    });
  }

  openActivityLog(complaintId: number) {
    let options: ModalOptions<ActivityLogComponent> = {
      backdrop: "static",
      class: "modal-lg",
      providers: [ProviderList],
    };
    options.initialState = {
      complaintId: complaintId
    };
    let modelRef = this.modalService.show(ActivityLogComponent, options);
    this._modelSubscription?.unsubscribe();
    this._modelSubscription = modelRef.onHide.subscribe((data) => {
    });
  }

  updateComplaintModal(complaintId: number) {
    let options: ModalOptions<UpdateComplaintComponent> = {
      backdrop: "static",
      class: "modal-lg",
      providers: [ProviderList],
    };
    options.initialState = {
      complaintId: complaintId
    };
    let modelRef = this.modalService.show(UpdateComplaintComponent, options);
    this._modelSubscription?.unsubscribe();
    this._modelSubscription = modelRef.onHide.subscribe((data) => {
      this.loadComplaintList();
    });
  }

  reOpen(complaintId: number, reopenModel: TemplateRef<any>) {
    this.modalRef = this.modalService.show(reopenModel, {
      backdrop: "static",
      keyboard: false,
      class: "modal-dialog-centered",
    });
    this.getComplaintDetails(complaintId);
  }

  getComplaintDetails(complaintId: number) {
    this._complaintService
      .getComplaintDetailsById(complaintId)
      .subscribe((response) => {
        if (response.Status === HttpStatus.Success) {
          this.complaintDetails = response?.Data;
          this.complaintUpdateFormGroup.setControlValues(this.complaintDetails);
        }
      });
  }

  submitReopen() {
    this.isDisabled = true;
    this.complaintDetails.ReopenRemark = this.reopenremark;
    this.complaintDetails.Status = 10;
    this.complaintUpdateFormGroup.setControlValues(this.complaintDetails);
    let formData = this.complaintUpdateFormGroup.getFormData();
    if (formData) {
      this._complaintService.reopenComplaint(formData).subscribe(
        (response) => {
          if (response.Status === HttpStatus.Failed) {

            this.loaderService.hideLoader();
            this.modalRef.hide();
            this.isDisabled = false;
            this._toastrService.error(
              "Cannot reopen, something went wrong",
              "Reopen"
            );
            this.reopenremark = ''
            return;
          }
          this._toastrService.success("Re opend successfully", "Reopen");
          this.modalRef.hide();
          this.reopenremark = ''
          this.loaderService.hideLoader();
          this.isDisabled = false;
          this.loadComplaintList();
        },
        (error) => {
          this.loaderService.hideLoader();
          this.modalRef.hide();
          this.isDisabled = false;

          this._toastrService.error(
            "Cannot reopen, something went wrong",
            "Reopen"
          );
          this.reopenremark = ''
        }
      );
    }
  }

  transferComplaint(complaintId: number) {
    let options: ModalOptions<TranferComplaintComponent> = {
      backdrop: "static",
      class: "modal-lg",
      providers: [ProviderList],
    };
    options.initialState = {
      complaintId: complaintId,
    };
    let modelRef = this.modalService.show(TranferComplaintComponent, options);
    this._modelSubscription?.unsubscribe();
    this._modelSubscription = modelRef.onHide.subscribe((data) => {
      this.loadComplaintList();
    });
  }

  exportReports(type: string) {
    switch (type.toString()) {
      case '1':
        this.exportDepartmentWiseReport();
        break;
      case '2':
        this.exportZoneWiseReport();
        break;
      case '3':
        this.exportPriorityWiseReport();
        break;
      case '4':
        this.exportAomWiseReport();
        break;
      case '5':
        this.exportComplaintsWiseXml();
        break;
      default:
        console.error('Unknown report type:', type);
    }
  }

  private loadComplaintList() {
    this._uiLoader.start();
    this._complaintService
      .getAllComplaints(this.allComplaintSearchModel)
      .subscribe((response) => {
        this.getDashBoardDataReports();
        this.complaintList.RecordsTotal = response?.Data?.RecordsTotal;
        this.complaintList.DataList = response?.Data?.Data;
        this._uiLoader.stop();
        this.complaintList.StartIndex =
          (this.searchModel.page - 1) * this.searchModel.pageSize + 1;
        this.complaintList.EndIndex =
          (this.searchModel.page - 1) * this.searchModel.pageSize +
          this.searchModel.pageSize;
        if (this.complaintList.EndIndex > this.complaintList.RecordsTotal) {
          this.complaintList.EndIndex = this.complaintList.RecordsTotal;
        }
        if (response.Status === HttpStatus.Success) {
          this.complaintList.DataList = response.Data.Data;
          this._uiLoader.stop();
        } else {
          this.loaderService.hideLoader();

          this.complaintList.DataList.splice(0);
        }
      });
  }

  dateToRangeChanged(selectedDates: Date): void {
    if (selectedDates) {
      const formattedToDate = DateFormatModel.getToDateFormat(selectedDates);
      if (formattedToDate) {
        this.formattedEndDate = formattedToDate;
        this.allComplaintSearchModel.FromDate = this.formattedStartDate;
        this.allComplaintSearchModel.ToDate = this.formattedEndDate;
        this.pagination.selectPage(1);
        this.loadComplaintList();
      }
    }
  }

  onItemsPerPageChange(event) {
    this.allComplaintSearchModel.page = 1;
    this.allComplaintSearchModel.pageSize = parseInt(event.target.value);
    this.pagination.selectPage(1);
    this.loadComplaintList();
  }

  getPriorityClass(priority: number): string {
    switch (priority) {
      case 10:
        return "badge badge-soft-danger rounded-5 font-size-10 px-2 py-1";
      case 20:
        return "badge badge-soft-success rounded-5 font-size-10 px-2 py-1";
      case 30:
        return "badge badge-soft-warning rounded-5 font-size-10 px-2 py-1";
      case 30:
        return "badge badge-soft-secondary rounded-5 font-size-10 px-2 py-1";
      default:
        return "";
    }
  }

  getStatusClass(status: number): string {
    switch (status) {
      case 10:
        return "badge badge-soft-danger rounded-5 font-size-10 px-2 py-1";
      case 20:
        return "badge badge-soft-success rounded-5 font-size-10 px-2 py-1";
      case 30:
        return "badge badge-soft-warning rounded-5 font-size-10 px-2 py-1";
      case 40:
        return "badge badge-soft-secondary rounded-5 font-size-10 px-2 py-1";
      default:
        return "";
    }
  }

  getFileIcon(fileUrl: string): string {
    if (fileUrl) {
      const extension = fileUrl.split(".").pop()?.toLowerCase();
      switch (extension) {
        case "pdf":
          return "fas fa-file-pdf"; // PDF icon
        case "jpg":
        case "jpeg":
        case "png":
          return "fas fa-file-image"; // Image icon
        case "doc":
        case "docx":
          return "fas fa-file-word"; // Word document icon
        case "xls":
        case "xlsx":
          return "fas fa-file-excel"; // Excel icon
        default:
          return "fas fa-file"; // Default file icon
      }
    }
    return "fas fa-file"; // Default icon if no extension found
  }

  pageChanged(event: PageChangedEvent): void {
    const pageSize = 10;
    const currentPage = event.page;
    const length = pageSize;
    this.allComplaintSearchModel.page = currentPage;
    this.allComplaintSearchModel.page = (currentPage - 1) * pageSize;
    this.allComplaintSearchModel.pageSize = length;
    this.allComplaintSearchModel.SearchNumber = "";
    this.loadComplaintList();
  }

  activeTab(activeTabId: number) {
    this.allComplaintSearchModel.page = 0;
    this.activeTabIndex = activeTabId;
    this.allComplaintSearchModel.SearchComplaintStatus = activeTabId;
    this.allComplaintSearchModel.SearchNumber = "";
    this.loadComplaintList();
  }

  loadTableData() {
    localStorage.setItem(
      "searchNumberString",
      this.allComplaintSearchModel.SearchNumber
    );
    this.allComplaintSearchModel.SearchClassificationId
    this.allComplaintSearchModel.SearchComplaintStatus =
      this.allComplaintSearchModel.SearchComplaintStatus;
    this.allComplaintSearchModel.SearchNumber =
      this.allComplaintSearchModel.SearchNumber;
    this.allComplaintSearchModel.SearchAOMId = this.allComplaintSearchModel.SearchAOMId;
    this.allComplaintSearchModel.SearchZoneName = this.allComplaintSearchModel.SearchZoneName;

    this.loadComplaintList();
  }

  deleteComplaintById(id: number) {
    if (!id) {
      return;
    }
    //show confirmation popup
    this._sweetAlertService.deleteConfirmationAlert().then((result) => {
      if (!result.value) {
        return;
      }

      //delete the record
      this._complaintService.deleteComplaintById(id).subscribe(
        (response) => {
          if (response.Status == HttpStatus.Success) {
            this._sweetAlertService.deleteConfirmationSuccessAlert();
            this.loadComplaintList();
          } else {
            this._sweetAlertService.deleteConfirmationFailedAlert();
          }
        },
        (error) => {
          this._sweetAlertService.deleteConfirmationFailedAlert(null, error);
        }
      );
    });
  }

  refreshList() {
    this.allComplaintSearchModel.page = 1;
    this.itemsPerPage = 10;
    this.allComplaintSearchModel.FromDate = "";
    this.allComplaintSearchModel.ToDate = "";
    this.allComplaintSearchModel.SearchNumber = "";
    this.allComplaintSearchModel.SearchComplaintPriority = 0;
    this.allComplaintSearchModel.SearchClassificationId = 0;
    this.allComplaintSearchModel.SearchStoreId = 0;

    this.allComplaintSearchModel.SearchAOMId = 0;
    this.allComplaintSearchModel.SearchZoneName = '';
    this.selectedFormDate = null;
    this.selectedToDate = null;
    this.loadComplaintList();
  }

  getDashBoardDataReports() {
    this._complaintService
      .getCountComplaintList(this.complaintSearchModel)
      .subscribe((response) => {
        if (response.Status === HttpStatus.Success) {
          this.complaintSummaryModel = response?.Data;
        }
      });
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  toggleShowMore(index: number): void {
    this.showMore[index] = !this.showMore[index];
  }

  getLimitedWords(text: string, limit: number): string {
    const words = text?.split(/[\s/]+/);
    if (words?.length > limit) {
      return words?.slice(0, limit).join(" ") + "...";
    }
    return text;
  }

  shouldShowToggle(description: string): boolean {
    if (!description) {
      return false;
    }
    const wordCount = description.split(/\s+/).length;
    return wordCount > 5;
  }

  //#endregion
}
