import { Component, Inject, TemplateRef, ViewChild } from "@angular/core";
import { PageChangedEvent, PaginationComponent } from "ngx-bootstrap/pagination";
import { DataTableModel } from "src/app/core/models/datatable.model";
import { HttpStatus } from "src/app/core/models/http-status";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { SweetAlertService } from "src/app/shared/ui/services/sweet-alert.service";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { Dayjs } from "dayjs";
import * as dayjs from "dayjs";
import { NgxDaterangepickerLocaleService } from "ngx-daterangepicker-bootstrap";
import { ToastrService } from "ngx-toastr";
import { saveAs } from "file-saver";
import { MomSearchModel } from "../model/mom-search.model";
import { MomModel } from "../model/mom.model";
import { DropdownListModel } from "../model/dropdown-list.model";
import { MOM_SERVICE, MomInterface } from "../services/mom.interface";
import { SendMailModel } from "../model/send-mail.model";

@Component({
  selector: "app-mom",
  templateUrl: "./mom.component.html",
  providers: [NgxDaterangepickerLocaleService],
})
export class MomComponent {

  //#region Fields

  dropsDown = "down";
  dropsUp = "up";
  opensRight = "right";
  opensCenter = "center";
  opensLeft = "left";
  selectedRangeCalendarTimeRight: any;
  selectedRangeCalendarCenter: any;
  selectedRangeCalendarAutoLeft: any;
  selectedSingleCalendarTimeRight: any;
  selectedSingleCalendarCenter: any;
  selectedSingleCalendarAutoLeft: any;
  selectedSimpleCalendarTimeUpRight: any;
  selectedSimpleCalendarUpCenter: any;
  selectedSimpleCalendarAutoUpLeft: any;
  selectedRangeCalendarTimeInline: any;
  maxDate?: Dayjs;
  minDate?: Dayjs;
  invalidDates: Dayjs[] = [];
  mailList: any;
  discussionPoints = [];
  ranges: any = {
    Today: [dayjs().startOf("day"), dayjs().endOf("day")],
    Yesterday: [
      dayjs().subtract(1, "day").startOf("day"),
      dayjs().subtract(1, "day").endOf("day"),
    ],
    "Last 7 days": [
      dayjs().subtract(6, "days").startOf("day"),
      dayjs().endOf("day"),
    ],
    "Last month": [
      dayjs().subtract(1, "month").startOf("month"),
      dayjs().subtract(1, "month").endOf("month"),
    ],
    "Last 3 month": [
      dayjs().subtract(3, "month").startOf("month"),
      dayjs().endOf("month"),
    ],
    "Last 1 year": [
      dayjs().subtract(12, "month").startOf("month"),
      dayjs().endOf("month"),
    ],
  };
  localeTime = {
    firstDay: 1,
    startDate: dayjs().startOf("day"),
    endDate: dayjs().endOf("day"),
    format: "YYYY-MM-DD",
    applyLabel: "Apply",
    cancelLabel: "Cancel",
    fromLabel: "From",
    toLabel: "To",
  };
  locale = {
    firstDay: 1,
    startDate: dayjs().startOf("day"),
    endDate: dayjs().endOf("day"),
    format: "YYYY-MM-DD",
    applyLabel: "Apply",
    cancelLabel: "Cancel",
    fromLabel: "From",
    toLabel: "To",
  };
  tooltips = [
    { date: dayjs(), text: "Today is just unselectable" },
    { date: dayjs().add(2, "days"), text: "Yeeeees!!!" },
  ];
  mailoptions: any;
  breadCrumbItems: any;
  currentPage: number = 0;
  itemsPerPage: number = 5;
  loadingXMLButton: Boolean = false;
  searchModel: MomSearchModel = new MomSearchModel();
  momModel: DataTableModel<MomModel>;
  dropdownListModel: DropdownListModel = new DropdownListModel();
  startDate: string;
  endDate: string;
  @ViewChild("pagination") pagination: PaginationComponent;
  searchTerm: any;
  @ViewChild("mailModal") mailModal: any;
  @ViewChild("DiscussionPointsModal") DiscussionPointsModal: any;
  modalRef: BsModalRef;
  momMailId: number;
  attendeeList: string;
  sendMailModel = { UserList: [] as string[] };
  invalidEmails: string[] = [];
  validationAttempted = false;

  //#endregion

  //#region Constructor

  constructor(
    @Inject(MOM_SERVICE) private _momService: MomInterface,
    private _uiLoader: NgxUiLoaderService,
    private _modalService: BsModalService,
    private toaster: ToastrService,
    @Inject(USER_AUTHENTICATION_SERVICE)
    private _userAuthService: UserAuthInterface,
    private _sweetAlertService: SweetAlertService
  ) {
    this.selectedRangeCalendarTimeRight = {
      startDate: dayjs().subtract(3, "months").startOf("months"),
      endDate: dayjs().endOf("months"),
    };
    this.selectedRangeCalendarCenter = {
      startDate: dayjs().startOf("day"),
      endDate: dayjs().endOf("day"),
    };
    this.selectedRangeCalendarAutoLeft = {
      startDate: dayjs().startOf("day"),
      endDate: dayjs().endOf("day"),
    };
    this.selectedSingleCalendarTimeRight = dayjs().startOf("day");
    this.selectedSingleCalendarCenter = dayjs().startOf("day");
    this.selectedSingleCalendarAutoLeft = dayjs().startOf("day");
    this.selectedSimpleCalendarTimeUpRight = {
      startDate: dayjs().startOf("day"),
      endDate: dayjs().endOf("day"),
    };
    this.selectedSimpleCalendarUpCenter = {
      startDate: dayjs().startOf("day"),
      endDate: dayjs().endOf("day"),
    };
    this.selectedSimpleCalendarAutoUpLeft = {
      startDate: dayjs().startOf("day"),
      endDate: dayjs().endOf("day"),
    };
    this.selectedRangeCalendarTimeInline = {
      startDate: dayjs().startOf("day"),
      endDate: dayjs().endOf("day"),
    };
  }

  //#endregion

  //#region Methods

  private loadPaginatedMomList(searchModel) {
    this._uiLoader.start();
    this._momService
      .getMomList(searchModel, this.startDate, this.endDate)
      .subscribe((response) => {
        this.momModel.RecordsTotal = response?.Data?.RecordsTotal;
        this.momModel.DataList = response?.Data?.Data;
        this._uiLoader.stop();
        this.momModel.StartIndex =
          (this.searchModel.page - 1) * this.searchModel.pageSize + 1;
        this.momModel.EndIndex =
          (this.searchModel.page - 1) * this.searchModel.pageSize +
          this.searchModel.pageSize;
        if (this.momModel.EndIndex > this.momModel.RecordsTotal) {
          this.momModel.EndIndex = this.momModel.RecordsTotal;
        }
        if (response.Status === HttpStatus.Success) {
          this.momModel.DataList = response.Data.Data;
          this._uiLoader.stop();
        } else {
          this._uiLoader.stop();
          this.momModel.DataList.splice(0);
        }
      });
  }

  ngOnInit(): void {
    this.searchModel = new MomSearchModel();
    this.momModel = new DataTableModel<MomModel>();
    this.startDate =
      this.selectedRangeCalendarTimeRight.startDate.format("YYYY-MM-DD");
    this.endDate =
      this.selectedRangeCalendarTimeRight.endDate.format("YYYY-MM-DD");
    this._uiLoader.start();
    this.loadPaginatedMomList(this.searchModel);
    this.getDropdownList();
  }

  getDropdownList() {
    this._momService.getAllDropdownList().subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {
          this.dropdownListModel.AvilableStoreModel =
            res.Data.AvailableStoreList;
        } else {
        }
      },
      (error) => { }
    );
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  isInvalidDate = (m: Dayjs) => {
    return this.invalidDates.some((d) => d.isSame(m, "day"));
  };

  isCustomDate = (date: Dayjs) => {
    return date.month() === 0 || date.month() === 6 ? "mycustomdate" : false;
  };

  isTooltipDate = (m: Dayjs) => {
    const tooltip = this.tooltips.find((tt) => tt.date.isSame(m, "day"));
    return tooltip ? tooltip.text : false;
  };

  addMailOption = (name: string) => {
    return { label: name, value: name };
  };

  getBadgeClass(status: string): string {
    switch (status) {
      case "Pending":
        return "badge bg-warning text-dark p-1";
      case "In Progress":
        return "badge bg-info text-dark p-1";
      case "Completed":
        return "badge bg-success p-1";
      case "On Hold":
        return "badge bg-secondary p-1";
      case "Cancelled":
        return "badge bg-danger p-1";
      default:
        return "badge bg-primary p-1";
    }
  }

  exportXml() {
    this.loadingXMLButton = true;
    this._momService
      .exportMom(this.searchModel, this.startDate, this.endDate)
      .subscribe({
        next: (response) => {
          saveAs(response, "mom.xlsx");
        },
        error: (err) => {
          this.toaster.error(err.Message);
        },
        complete: () => {
          this.loadingXMLButton = false;
        }
      });
  }

  isValidEmails(emails: string[]): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emails.every((email) => emailRegex.test(email));
  }

  sendMail() {
    this._uiLoader.start();
    let sendMailModel = new SendMailModel();
    sendMailModel.MomId = this.momMailId;

    sendMailModel.UserList = this.mailList?.map((mail) => mail.value);
    this.validateEmails();
    if (this.invalidEmails.length > 0) {
      this._uiLoader.stop();
      return;
    }
    this._momService.sendMail(sendMailModel).subscribe(
      (res) => {
        if (res.Status == HttpStatus.Success) {
          this.toaster.success(res.Message);
          this.mailList = [];
          this.modalRef.hide();
          this._uiLoader.stop();
          this.mailList = [];
        } else {
          this.toaster.error(res.Message);
          this.modalRef.hide();
          this.mailList = [];
          this._uiLoader.stop();
        }
      },
      (error) => {
        this.toaster.error(error);
        this.mailList = [];
        this._uiLoader.stop();
      }
    );
  }

  validateEmails() {
    this.validationAttempted = true;
    this.sendMailModel.UserList = this.mailList?.map((mail) => mail.value);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    this.invalidEmails = this.sendMailModel.UserList.filter(
      (email) => !emailRegex.test(email)
    );
  }

  showAttendeeList(
    attendees: string,
    attendeeListModal: TemplateRef<any>
  ): void {
    this.attendeeList = attendees;

    this.modalRef = this._modalService.show(attendeeListModal, {
      backdrop: "static",
      keyboard: false,
      class: "modal-dialog-centered modal-md",
    });
  }

  datesUpdatedRange($event: any) {
    const startDate = $event.startDate;
    const endDate = $event.endDate;

    this.startDate = startDate?.format("YYYY-MM-DD");
    this.endDate = endDate?.format("YYYY-MM-DD");
    this.loadPaginatedMomList(this.searchModel);
  }

  pageChanged(event: PageChangedEvent): void {
    const pageSize = 10;
    const currentPage = event.page;
    const length = pageSize;
    this.searchModel.page = currentPage;
    this.searchModel.page = (currentPage - 1) * pageSize;
    this.searchModel.pageSize = length;
    this.loadPaginatedMomList(this.searchModel);
  }

  getStoreFilterList() {
    this.loadPaginatedMomList(this.searchModel);
  }

  mailpopup(id: number, mailModal: TemplateRef<any>) {
    this.momMailId = id;
    this.mailList = [];
    this.invalidEmails = [];
    this.modalRef = this._modalService.show(mailModal, {
      backdrop: "static",
      keyboard: false,
      class: "modal-dialog-centered modal-md",
    });
  }

  discussionPointsModal(
    DiscussionPoints,
    DiscussionPointsModal: TemplateRef<any>
  ) {
    this.discussionPoints = DiscussionPoints;
    this.modalRef = this._modalService.show(DiscussionPointsModal, {
      backdrop: "static",
      keyboard: false,
      class: "modal-dialog-centered modal-lg",
    });
  }

  refreshList() {
    this.searchModel = new MomSearchModel();
    this.selectedRangeCalendarTimeRight = {
      startDate: dayjs().subtract(3, "months").startOf("months"),
      endDate: dayjs().endOf("months"),
    };
    this.startDate =
      this.selectedRangeCalendarTimeRight.startDate.format("YYYY-MM-DD");
    this.endDate =
      this.selectedRangeCalendarTimeRight.endDate.format("YYYY-MM-DD");

    this.loadPaginatedMomList(this.searchModel);
  }

  onSearchChange(searchTerm: string) {
    if (searchTerm) {
      this.searchModel.Search = searchTerm.trim();
      this.loadPaginatedMomList(this.searchModel);
    }
  }

  deleteMom(id: number) {
    if (!id) {
      return;
    }

    this._sweetAlertService.deleteMOMConfirmationAlert().then((result) => {
      if (!result.value) {
        return;
      }
      //delete the record
      this._uiLoader.start();
      this._momService.deleteMomByID(id).subscribe(
        (response) => {
          if (response.Status == HttpStatus.Success) {
            this._uiLoader.stop();
            this._sweetAlertService.deleteConfirmationSuccessAlert();
            this.loadPaginatedMomList(this.searchModel);
          } else {
            this._sweetAlertService.deleteConfirmationFailedAlert();
          }
        },
        (error) => {
          this._uiLoader.stop();
          this._sweetAlertService.deleteConfirmationFailedAlert(null, error);
        }
      );
    });
  }

  printDiv() {
    const printFrame = window.frames["print_frame"];
    const content = document.getElementById("printableTable")?.innerHTML;
    const styles = Array.from(document.styleSheets)
      .map((styleSheet: CSSStyleSheet) => {
        try {
          return Array.from(styleSheet.cssRules).map((rule) => rule.cssText).join("");
        } catch (error) {
          return "";
        }
      })
      .join("");
    printFrame.document.body.innerHTML = `
      <html>
        <head>
          <style>
            ${styles}
            /* Add any specific styles for the print view here */
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 8px; text-align: left; border: 1px solid #ddd; }
            body { font-family: Arial, sans-serif; }
          </style>
        </head>
        <body>
          ${content || ""}
        </body>
      </html>
    `;
    printFrame.window.focus();
    printFrame.window.print();
  }

  addOption = (name: string) => {
    let splitItem = name.split(",");
    return { label: splitItem[0], value: splitItem[0] };
  };

  someAction(e) {
    if (e.key === "," || e.key === " ") {
      const enterEvent = new KeyboardEvent("keydown", {
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        which: 13,
        bubbles: true,
      });
      e.target.dispatchEvent(enterEvent);
    }
  }

  onItemsPerPageChange(event) {
    this.searchModel.page = 1;
    this.pagination.selectPage(1);
    this.searchModel.pageSize = event.target.value;
    this.loadPaginatedMomList(this.searchModel);
  }

  //#endregion
}
