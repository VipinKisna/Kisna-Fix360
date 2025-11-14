import { Component, Inject, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { HttpStatus } from "src/app/core/models/http-status";
import { PageChangedEvent, PaginationComponent } from "ngx-bootstrap/pagination";
import { ToastrService } from "ngx-toastr";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { UserSearchModel } from "src/app/shared/models/user-search.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { Subscription } from "rxjs";
import { SweetAlertService } from "src/app/shared/ui/services/sweet-alert.service";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { saveAs } from 'file-saver'
import { ActivatedRoute } from "@angular/router";
import { DateFormatModel } from "src/app/core/models/date-format.model";
import { Auth_SERVICE, AuthenticationInterface } from "src/app/account/auth/services/auth.interface";
import { DashboardSearchModel } from 'src/app/core/models/dashboard-search.model';
import { PERMISSIONS_SERVICE, UserPermissionsInterface } from 'src/app/shared/common/permissions/user-permissions.interface';
import { REPORT_SERVICE, ReportInterface } from '../../services/report.interface';
import { AllComplaintSearchModel } from "../../model/all-complaint-search.model";
import { complaintSearchModel } from "../../model/complaint-search-model";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { ComplaintSummaryModel } from "../../model/complaint-summary.model";
import { ComplaintModel } from "../../model/complaint-model";

@Component({
  selector: "app-report",
  templateUrl: "./reports-list.component.html",
  styleUrls: ["./reports-list.component.scss"],
})
export class ReportComponent implements OnInit {

  //#region Fields

  breadCrumbItems: Array<{}>;
  currentPage: number = 0;
  summaryModel: ComplaintSummaryModel;
  allComplaintSearchModel: AllComplaintSearchModel;
  complaintList: DataTableModel<ComplaintModel>;
  itemsPerPage: number = 5;
  loadingXMLButton: Boolean = false;
  complaintSearchModel: complaintSearchModel = new complaintSearchModel();
  searchModel: UserSearchModel;
  formattedEndDate: string;
  availableAomList: Array<SelectListItem> = new Array<SelectListItem>();
  availableStoreZoneList: Array<SelectListItem> = new Array<SelectListItem>();
  modalRef: BsModalRef;
  minDate: Date = new Date();
  selectedFormDate: string = "";
  @ViewChild("pagination") pagination: PaginationComponent;
  selectedToDate: string = "";
  _storeList: Array<SelectListItem> = new Array<SelectListItem>();
  _complaintProblemList: Array<SelectListItem> = new Array<SelectListItem>();
  _modelSubscription: Subscription;
  formattedStartDate: string;
  activeTabIndex: number;
  deleteGroupId: number;
  searchTerm: string = "";
  dashboardSearchModel: DashboardSearchModel;
  reportArray = [
    { TypeName: "Department-wise Report", Id: 1 },
    { TypeName: "Zone-wise Report", Id: 2 },
    { TypeName: "Priority-wise Report", Id: 3 },
    { TypeName: "Aom-wise Report", Id: 4 },
    { TypeName: "Complaints-wise Report", Id: 5 },

  ];
  _priorityList = [
    // {Value:'0',Text:'Select'},
    { Value: "10", Text: "High" },
    { Value: "20", Text: "Medium" },
    { Value: "30", Text: "Low" },
  ];
  isStore: boolean = false;
  showMore: boolean[];
  currentUser: any;

  //#endregion

  //#region Constructor

  constructor(
    @Inject(REPORT_SERVICE)
    private _reportService: ReportInterface,
    private toaster: ToastrService,
    private _uiLoader: NgxUiLoaderService,
    private modalService: BsModalService,
    @Inject(PERMISSIONS_SERVICE) private _userpermisions: UserPermissionsInterface,
    private _sweetAlertService: SweetAlertService,
    @Inject(USER_AUTHENTICATION_SERVICE)
    private _userAuthService: UserAuthInterface,
    private _router: ActivatedRoute,
    @Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface
  ) { }

  //#endregion

  //#region Properties

  get hasPermissions() {
    return this._userpermisions.getUserPermissions();
  }

  //#endregion

  //#region Utilities

  private getDashBoardDataReports() {
    this._reportService
      .getCountComplaintList(this.complaintSearchModel)
      .subscribe((response) => {
        if (response.Status === HttpStatus.Success) {
          this.summaryModel = response?.Data;
        }
      });
  }

  private checkRouteAndRemoveItem(): void {
    this._router.url.subscribe((urlSegments) => {
      var route = urlSegments.map((segment) => segment.path).join("/");
      if (!route.startsWith("user-management")) {
        localStorage.removeItem("searchNumberString");
      }
    });
  }

  private getZoneList() {
    this._reportService.getStoreZoneList().subscribe(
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
    this._reportService.getAvailableAOMSelectList().subscribe(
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

  private exportDepartmentWiseReport() {
    this.loadingXMLButton = true;
    this._reportService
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
    this._reportService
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
    this._reportService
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
    this._reportService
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
    this._reportService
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

  private getStoreList() {
    this._reportService.getStoreList().subscribe(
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

  private loadComplaintList() {
    this._uiLoader.start();
    this._reportService
      .getAllComplaints(this.allComplaintSearchModel)
      .subscribe((response) => {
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
          this.getDashBoardDataReports();
          this.complaintList.DataList = response.Data.Data;
          this._uiLoader.stop();
        } else {
          this._uiLoader.stop();
          this.complaintList.DataList.splice(0);
        }
      });
  }

  //#endregion

  ngOnInit(): void {
    this.searchModel = new UserSearchModel();
    this.allComplaintSearchModel = new AllComplaintSearchModel();
    this.complaintList = new DataTableModel<ComplaintModel>();
    this.dashboardSearchModel = new DashboardSearchModel();
    this._uiLoader.start();
    this.activeTabIndex = 10;
    this.allComplaintSearchModel.SearchComplaintStatus = 10;
    this.allComplaintSearchModel.SearchNumber = "";
    this.allComplaintSearchModel.SearchStoreId = 0;
    this.allComplaintSearchModel.SearchClassificationId = 0;
    this.allComplaintSearchModel.SearchComplaintPriority = 0;
    this.allComplaintSearchModel.DepartmentIds = 1;
    this.currentUser = this.authenticationService.getCurrentuser();
    this.isStore = this.currentUser.IsStore;
    this.allComplaintSearchModel.SearchNumber =
      localStorage.getItem("searchNumberString") ?? "";
    this.showMore = Array(this.complaintList.DataList.length).fill(false);
    this._router.queryParams.subscribe((params) => {
      const id = +params["statusId"];
      if (id) {
        this.allComplaintSearchModel.SearchComplaintStatus = id;
        this.activeTab(id);
      }
    });
    this.checkRouteAndRemoveItem()
    this.getComplaintClarificationData();
    this.loadComplaintList();
    this.getZoneList();
    this.getAomList();
    this.getStoreList();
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

  getComplaintClarificationData() {
    this._reportService
      .getAllComplaintsClarifications(this.complaintSearchModel)
      .subscribe((response) => {
        if (response.Status === HttpStatus.Success) {
          this._complaintProblemList = response.Data;
        }
      });
  }

  getPriorityClass(priority: number): string {
    switch (priority) {
      case 10:
        return "badge badge-soft-danger rounded-5 font-size-10 px-2 py-1";
      case 20:
        return "badge badge-soft-success rounded-5 font-size-10 px-2 py-1";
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
        return "badge badge-soft-secondary rounded-5 font-size-10 px-2 py-1";
      case 30:
        return "badge badge-soft-success rounded-5 font-size-10 px-2 py-1";
      default:
        return "";
    }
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

  getFileIcon(fileUrl: string): string {
    if (fileUrl) {
      const extension = fileUrl.split(".").pop()?.toLowerCase();
      switch (extension) {
        case "pdf":
          return "fas fa-file-pdf";
        case "jpg":
        case "jpeg":
        case "png":
          return "fas fa-file-image";
        case "doc":
        case "docx":
          return "fas fa-file-word";
        case "xls":
        case "xlsx":
          return "fas fa-file-excel";
        default:
          return "fas fa-file";
      }
    }
    return "fas fa-file";
  }

  onItemsPerPageChange(event) {
    this.allComplaintSearchModel.page = 1;
    this.pagination.selectPage(1);
    this.allComplaintSearchModel.pageSize = event.target.value;
    this.loadComplaintList();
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
    this.allComplaintSearchModel.SearchComplaintStatus =
      this.allComplaintSearchModel.SearchComplaintStatus;
    this.allComplaintSearchModel.SearchNumber =
      this.allComplaintSearchModel.SearchNumber;
    this.loadComplaintList();
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  // Toggle function for showing more/less text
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
    return wordCount >= 5;
  }
}
