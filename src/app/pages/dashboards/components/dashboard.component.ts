import { Component, OnInit, ViewChild, Inject } from '@angular/core';
import { UntypedFormBuilder, Validators, UntypedFormGroup } from '@angular/forms';
import { ChartType, ChatMessage } from '../models/saas.model';
import { basicColumChart } from '../constants/chart-type-data';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { HttpStatus } from 'src/app/core/models/http-status';
import { DASHBOARD_SERVICE } from '../services/IDashboard.service';
import { DashboardService } from '../services/Dashboard.service';
import { Router } from '@angular/router';
import dayjs, { Dayjs } from 'dayjs';
import { SelectListItem } from 'src/app/core/models/select-list-item.model';
import { User } from 'src/app/core/models/auth.models';
import { CountResponseModel, DashboardResponseModel } from '../models/dashboard-response.model';
import { DashboardSearchModel } from 'src/app/core/models/dashboard-search.model';
import { SearchBdayAnniversaryModel } from '../models/bday-anniversary.model';
import { BdayAnniveryResponseDetails } from '../models/bday-anniversary.response.model';
import { USER_AUTHENTICATION_SERVICE, UserAuthInterface } from 'src/app/core/services/user-auth.interface';
import { ComplaintValueModel } from '../models/complaint-volumes';

@Component({
  selector: "app-saas",
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.scss"],
})
export class DashboardComponent implements OnInit {

  //#region Fields

  categories: string[] = [];
  userId: number;
  _userDetails: User;
  private AUTH_USER_KEY_NAME = "kisna.auth.usp";
  selectedAnniversaryStore: string | null = null;
  selectedBirthdayStore: string | null = null;
  series: { name: string; data: number[] }[] = [];
  selectedFilter: string = "day";
  currentYear: string;
  minYear = 2023;
  dashboardResponseModel: DashboardResponseModel;
  summuryAnalysiss: DashboardResponseModel;
  _countResponseModel: CountResponseModel;
  dashboardSearchModel: DashboardSearchModel;
  searchBdayAnniversaryModel: SearchBdayAnniversaryModel;
  searchAnniversaryModel: SearchBdayAnniversaryModel;
  bdayAnniveryResponseDetails: Array<BdayAnniveryResponseDetails>;
  aniversarryResponseDetails: Array<BdayAnniveryResponseDetails>;
  myInterval = 4000;
  activeSlideIndex = 0;
  activeSlideIndexB = 0;
  activeSlideIndexA = 0;
  basicColumChart: ChartType;
  rangeareaChart: ChartType;
  filterList = [
    { Text: "Day", Value: "1" },
    { Text: "Week", Value: "2" },
    { Text: "Month", Value: "3" },
    { Text: "Year", Value: "4" },
  ];
  @ViewChild("scrollRef") scrollRef;
  // bread crumb items
  breadCrumbItems: Array<{}>;
  earningLineChart: ChartType;
  salesAnalyticsDonutChart: ChartType;
  ChatData: ChatMessage[];
  sassEarning: any;
  sassTopSelling: any;
  formData: UntypedFormGroup;
  IsShowAnniversaryList: boolean = false;
  IsShowBirthdayList: boolean = false;

  // Form submit
  chatSubmit: boolean;
  openPeriod: string = "today";
  inprogressPeriod: string = "today";
  closePeriod: string = "today";
  reopenPeriod: string = "today";
  yearList: any[];
  selectedYear: string;
  startDate: string;
  endDate: string;
  dropsDown = "down";
  dropsUp = "up";
  opensRight = "right";
  opensCenter = "center";
  opensLeft = "left";
  selectedRangeCalendarTimeRight: any;
  selectedRangeCalendarTimeRightBirthday: any;
  selectedRangeCalendarTimeRightAnniversary: any;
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
  selectStoresList: Array<SelectListItem>;
  IsAdmin: boolean;
  IsEmployee: boolean;
  IsStore: boolean;
  extractedNumbers: string[] = [];
  selectedStore: string[] = [];
  selectedData: any;
  IsManager: boolean = false;
  aniversaryall: any[];
  birthdayall: any[];
  complaintVolumes: Array<ComplaintValueModel>;
  totals: { TotalCount: number; OpenCount: number; ClosedCount: number; InprogressCount: number; ReopenCount: number; };
  ranges: any = {

    Today: [dayjs().startOf("day"), dayjs().endOf("day")],
    Tomorrow: [
      dayjs().add(1, "day").startOf("day"),
      dayjs().add(1, "day").endOf("day"),
    ],

    "Next Week": [
      dayjs().add(1, "week").startOf("week"),
      dayjs().add(1, "week").endOf("week"),
    ],
    "Next Two Weeks": [
      dayjs().add(1, "week").startOf("week"),
      dayjs().add(2, "weeks").endOf("week"),
    ],
    "Next Month": [
      dayjs().add(1, "month").startOf("month"),
      dayjs().add(1, "month").endOf("month"),
    ],
    "Next Two Months": [
      dayjs().add(1, "month").startOf("month"),
      dayjs().add(2, "months").endOf("month"),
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

  //#endregion

  //#region Constructor

  constructor(
    private router: Router,
    public formBuilder: UntypedFormBuilder,
    private _uiLoader: NgxUiLoaderService,
    @Inject(DASHBOARD_SERVICE) private _dashboardService: DashboardService,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
  ) {
    this.selectedRangeCalendarTimeRightBirthday = {
      startDate: dayjs().startOf("day"),
      endDate: dayjs().endOf("day"),
    };
    this.selectedRangeCalendarTimeRightAnniversary = {
      startDate: dayjs().startOf("day"),
      endDate: dayjs().endOf("day"),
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

  //#region Properties

  get form() {
    return this.formData.controls;
  }

  //#endregion

  //#region Utilities

  private _fetchData() {
    this.basicColumChart = basicColumChart;
  }

  //#endregion

  //#region Methods

  isInvalidDate = (m: Dayjs) => {
    return this.invalidDates.some((d) => d.isSame(m, "day"));
  };

  isCustomDate = (date: Dayjs) => {
    return date.month() === 0 || date.month() === 6 ? "mycustomdate" : false;
  };

  isTooltipDate = (m: Dayjs) => {
    const tooltip = this.tooltips.find((tt) => tt.date.isSame(m, "day"));
    return tooltip ? tooltip.text : false;
  }

  ngOnInit(): void {
    this.dashboardSearchModel = new DashboardSearchModel();
    this.startDate = this.selectedRangeCalendarTimeRightBirthday.startDate.format("YYYY-MM-DD");
    this.endDate = this.selectedRangeCalendarTimeRightBirthday.endDate.format("YYYY-MM-DD");
    this.searchBdayAnniversaryModel = new SearchBdayAnniversaryModel();
    this.searchAnniversaryModel = new SearchBdayAnniversaryModel();
    this.bdayAnniveryResponseDetails = new Array<BdayAnniveryResponseDetails>();
    this.aniversarryResponseDetails = new Array<BdayAnniveryResponseDetails>();
    let currentUser = JSON.parse(localStorage.getItem(this.AUTH_USER_KEY_NAME));
    this.IsAdmin = currentUser?.IsAdmin;
    this.IsEmployee = currentUser?.IsEmployee;
    this.IsStore = currentUser?.IsStore;
    this.userId = currentUser?.Id;
    this.getUserDetailsById();

    this.breadCrumbItems = [
      { label: "Dashboards" },
      { label: "dashboard", active: true },
    ];
    this._fetchData();
    this.formData = this.formBuilder.group({
      message: ["", [Validators.required]],
    });
    this.dashboardSearchModel.status = 10;
    this.dashboardSearchModel.year = new Date().getFullYear().toString();
    this.currentYear = new Date().getFullYear().toString();
    this.yearList = [];
    for (let year = this.minYear; year <= parseInt(this.currentYear); year++) {
      this.yearList.push({
        Value: (year - this.minYear + 1).toString(),
        Text: year.toString(),
      });
    }
    let data = this.yearList.length - 1;
    this.selectedYear = this.yearList[data]?.Value;
    this.getDashBoardDataReports();

  }

  extractNumbers() {
    this.extractedNumbers = this.selectStoresList?.map(item => item.Text.split('-')[0]);
  }

  onAnniversaryFilterStoreChange(val: any) {
    if (this.IsStore) {
      this.startDate = this.selectedRangeCalendarTimeRightAnniversary.startDate.format("YYYY-MM-DD");
      this.endDate = this.selectedRangeCalendarTimeRightAnniversary.endDate.format("YYYY-MM-DD");
      this.searchAnniversaryModel.fromDate = this.startDate;
      this.searchAnniversaryModel.toDate = this.endDate;
      this.searchAnniversaryModel.storeCode = this.extractedNumbers;
      this.searchAnniversaryModel.days = "anniversary";
      this.searchAnniversaryModel.search_text = null;
      this.IsShowAnniversaryList = false;
      this.getanniversary();
      return;
    }
    this.selectedStore = [];
    if (val?.Value == '0') {
      this.selectedStore = [];
    }
    if (val != null && val?.Value > '0') {
      this.selectedStore.push(val?.Text.split('-')[0]);
    }
    if (val == null) {
      if (this.selectedAnniversaryStore) {
        this.selectedData = this.selectStoresList?.filter((item) => item.Value == this.selectedAnniversaryStore);
        this.selectedStore.push(this.selectedData[0]?.Text.split('-')[0]);
      }

    }
    const currentDate = new Date();
    const isCurrentDateSelected = this.isCurrentDateSelected(this.selectedRangeCalendarTimeRightAnniversary, currentDate);
    if (!isCurrentDateSelected) {
      this.IsShowAnniversaryList = true;
    }
    else {
      this.IsShowAnniversaryList = false;
    }
    if (!this.IsAdmin) {
      if (!isCurrentDateSelected && this.selectedRangeCalendarTimeRightAnniversary && this.selectedBirthdayStore) {
        this.IsShowAnniversaryList = true;
      }
    }
    if (this.IsAdmin || true) {
      this.extractNumbers();
      this.startDate = this.selectedRangeCalendarTimeRightAnniversary.startDate.format("YYYY-MM-DD");
      this.endDate = this.selectedRangeCalendarTimeRightAnniversary.endDate.format("YYYY-MM-DD");
      this.searchAnniversaryModel.fromDate = this.startDate;
      this.searchAnniversaryModel.toDate = this.endDate;
      if (this.selectedStore.length > 0) {
        this.searchAnniversaryModel.storeCode = this.selectedStore;

      }
      else {
        this.searchAnniversaryModel.storeCode = this.extractedNumbers;

      }
      this.searchAnniversaryModel.days = "anniversary";
      this.searchAnniversaryModel.search_text = null;
      this.getanniversary();
    }
  }

  calculateTotals() {
    this.totals = {
      TotalCount: this.complaintVolumes.reduce((sum, complaint) => sum + (complaint.TotalCount || 0), 0),
      OpenCount: this.complaintVolumes.reduce((sum, complaint) => sum + (complaint.OpenCount || 0), 0),
      ClosedCount: this.complaintVolumes.reduce((sum, complaint) => sum + (complaint.ClosedCount || 0), 0),
      InprogressCount: this.complaintVolumes.reduce((sum, complaint) => sum + (complaint.InprogressCount || 0), 0),
      ReopenCount: this.complaintVolumes.reduce((sum, complaint) => sum + (complaint.ReopenCount || 0), 0),
    };
  }

  getUserDetailsById() {
    this._dashboardService.getUserById(this.userId).subscribe(response => {
      if (response.Status == HttpStatus.Success) {
        this._userDetails = response.Data;
        let roleName = this._userDetails.UserRoleName.toLowerCase();
        this.IsManager = false;
        if (roleName == 'manager') {
          this.IsAdmin = false;
          this.IsStore = false;
          this.IsEmployee = false;
          this.IsManager = true;
        }
        if (this.IsAdmin) {
          this.getDropdownList();
        }
        if (this.IsManager) {
          this.getMangerStore();
        }
        if (this.IsStore) {
          this.getUserDetailsByIdForStore();
        }

      }
    });
  }

  getUserDetailsByIdForStore() {
    this._dashboardService.getUserById(this.userId).subscribe(response => {
      if (response.Status == HttpStatus.Success) {
        this._userDetails = response.Data;
        this.selectStoresList = [];
        let storeName = response?.Data?.StoreName;
        this.extractedNumbers.push(storeName.split('-')[0]);
        this.startDate = this.selectedRangeCalendarTimeRightBirthday.startDate.format("YYYY-MM-DD");
        this.endDate = this.selectedRangeCalendarTimeRightBirthday.endDate.format("YYYY-MM-DD");
        this.searchBdayAnniversaryModel.fromDate = this.startDate;
        this.searchBdayAnniversaryModel.toDate = this.endDate;
        this.searchBdayAnniversaryModel.storeCode = this.extractedNumbers;
        this.searchBdayAnniversaryModel.days = "birthday";
        this.searchBdayAnniversaryModel.search_text = null;
        this.IsShowBirthdayList = false;
        this.getBirthdayDate();
        //for aniversarry
        this.startDate = this.selectedRangeCalendarTimeRightAnniversary.startDate.format("YYYY-MM-DD");
        this.endDate = this.selectedRangeCalendarTimeRightAnniversary.endDate.format("YYYY-MM-DD");
        this.searchAnniversaryModel.fromDate = this.startDate;
        this.searchAnniversaryModel.toDate = this.endDate;
        this.searchAnniversaryModel.storeCode = this.extractedNumbers;
        this.searchAnniversaryModel.days = "anniversary";
        this.searchAnniversaryModel.search_text = null;
        this.IsShowAnniversaryList = false;
        this.getanniversary();


      }
    });
  }

  getDropdownList() {
    this._dashboardService.getAllDropdownList().subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {


          this.selectStoresList = res?.Data?.AvailableStoreList;
          this.selectStoresList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService));
          if (this.IsAdmin) {
            this.extractNumbers();
            this.startDate = this.selectedRangeCalendarTimeRightBirthday.startDate.format("YYYY-MM-DD");
            this.endDate = this.selectedRangeCalendarTimeRightBirthday.endDate.format("YYYY-MM-DD");
            this.searchBdayAnniversaryModel.fromDate = this.startDate;
            this.searchBdayAnniversaryModel.toDate = this.endDate;
            this.searchBdayAnniversaryModel.storeCode = this.extractedNumbers;
            this.searchBdayAnniversaryModel.days = "birthday";
            this.searchBdayAnniversaryModel.search_text = null;
            this.IsShowBirthdayList = false;
            this.getBirthdayDate();
            //for aniversarry
            this.startDate = this.selectedRangeCalendarTimeRightBirthday.startDate.format("YYYY-MM-DD");
            this.endDate = this.selectedRangeCalendarTimeRightBirthday.endDate.format("YYYY-MM-DD");
            this.searchAnniversaryModel.fromDate = this.startDate;
            this.searchAnniversaryModel.toDate = this.endDate;
            this.searchAnniversaryModel.storeCode = this.extractedNumbers;
            this.searchAnniversaryModel.days = "anniversary";
            this.searchAnniversaryModel.search_text = null;
            this.IsShowAnniversaryList = false;
            this.getanniversary();

          }

        }
      }
    );
  }

  getMangerStore() {
    this._dashboardService.getMangerStore(this.userId).subscribe((res) => {
      this.selectStoresList = [];
      this.selectStoresList = res?.Data;
      this.selectStoresList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService));
      this.extractNumbers();
      this.startDate = this.selectedRangeCalendarTimeRightBirthday.startDate.format("YYYY-MM-DD");
      this.endDate = this.selectedRangeCalendarTimeRightBirthday.endDate.format("YYYY-MM-DD");
      this.searchBdayAnniversaryModel.fromDate = this.startDate;
      this.searchBdayAnniversaryModel.toDate = this.endDate;
      this.searchBdayAnniversaryModel.storeCode = this.extractedNumbers;
      this.searchBdayAnniversaryModel.days = "birthday";
      this.searchBdayAnniversaryModel.search_text = null;
      this.IsShowBirthdayList = false;
      this.getBirthdayDate();
      //for aniversarry
      this.startDate = this.selectedRangeCalendarTimeRightBirthday.startDate.format("YYYY-MM-DD");
      this.endDate = this.selectedRangeCalendarTimeRightBirthday.endDate.format("YYYY-MM-DD");
      this.searchAnniversaryModel.fromDate = this.startDate;
      this.searchAnniversaryModel.toDate = this.endDate;
      this.searchAnniversaryModel.storeCode = this.extractedNumbers;
      this.searchAnniversaryModel.days = "anniversary";
      this.searchAnniversaryModel.search_text = null;
      this.IsShowAnniversaryList = false;
      this.getanniversary();


    });
  }

  onBirthdayFilterStoreChange(val: any) {
    if (this.IsStore) {
      this.startDate = this.selectedRangeCalendarTimeRightBirthday.startDate.format("YYYY-MM-DD");
      this.endDate = this.selectedRangeCalendarTimeRightBirthday.endDate.format("YYYY-MM-DD");
      this.searchBdayAnniversaryModel.fromDate = this.startDate;
      this.searchBdayAnniversaryModel.toDate = this.endDate;
      this.searchBdayAnniversaryModel.storeCode = this.extractedNumbers;
      this.searchBdayAnniversaryModel.days = "birthday";
      this.searchBdayAnniversaryModel.search_text = null;
      this.IsShowBirthdayList = false;
      this.getBirthdayDate();
      return;
    };
    this.selectedStore = [];
    if (val?.Value == '0') {
      this.selectedStore = [];
    }
    if (val != null && val?.Value > '0') {
      this.selectedStore.push(val?.Text.split('-')[0]);
    }

    if (val == null) {
      if (this.selectedBirthdayStore) {


        this.selectedData = this.selectStoresList?.filter((item) => item.Value == this.selectedBirthdayStore);
        this.selectedStore.push(this.selectedData[0]?.Text.split('-')[0]);
      }
    }
    const currentDate = new Date();
    const isCurrentDateSelected = this.isCurrentDateSelected(this.selectedRangeCalendarTimeRightBirthday, currentDate);
    if (!isCurrentDateSelected) {
      this.IsShowBirthdayList = true;
    }
    else {
      this.IsShowBirthdayList = false;
    }
    if (!this.IsAdmin) {
      // Check if store is selected or date range is not the current date
      if (!isCurrentDateSelected && this.selectedRangeCalendarTimeRightBirthday && this.selectedBirthdayStore) {
        this.IsShowBirthdayList = true;



      }
    }
    if (this.IsAdmin || true) {
      this.extractNumbers();
      this.startDate = this.selectedRangeCalendarTimeRightBirthday.startDate.format("YYYY-MM-DD");
      this.endDate = this.selectedRangeCalendarTimeRightBirthday.endDate.format("YYYY-MM-DD");
      this.searchBdayAnniversaryModel.fromDate = this.startDate;
      this.searchBdayAnniversaryModel.toDate = this.endDate;
      if (this.selectedStore.length > 0) {
        this.searchBdayAnniversaryModel.storeCode = this.selectedStore;

      }
      else {
        this.searchBdayAnniversaryModel.storeCode = this.extractedNumbers;

      }
      this.searchBdayAnniversaryModel.days = "birthday";
      this.searchBdayAnniversaryModel.search_text = null;
      this.getBirthdayDate();
    }
  }

  getBirthdayDate() {
    this._dashboardService
      .getBdayAnniversaryData(this.searchBdayAnniversaryModel)
      .subscribe(
        (res) => {
          if (res?.data) {
            this.bdayAnniveryResponseDetails = res?.data;
            this.birthdayall = this.bdayAnniveryResponseDetails
              .map(store => store.records)
              .reduce((acc, records) => acc.concat(records), []);

          }
          else {
            this.bdayAnniveryResponseDetails = [];
            this.bdayAnniveryResponseDetails.length = 0;

          }
        },
        (error) => {
          alert("something went wrong");
        }
      );
  }

  getanniversary() {
    this._dashboardService
      .getBdayAnniversaryData(this.searchAnniversaryModel)
      .subscribe(
        (res) => {
          if (res?.data) {
            this.aniversarryResponseDetails = res?.data;

            this.aniversaryall = this.aniversarryResponseDetails
              .map(store => store.records)
              .reduce((acc, records) => acc.concat(records), []);
          }
          else {
            this.aniversarryResponseDetails = [];
            this.aniversarryResponseDetails.length = 0;

          }
        },
        (error) => {
          alert("something went wrong");
        }
      );
  }

  isCurrentDateSelected(
    range: { startDate: Date; endDate: Date } | null,
    currentDate: Date
  ): boolean {
    if (!range || !range.startDate || !range.endDate) {
      return false;
    }

    const start = new Date(range.startDate);
    const end = new Date(range.endDate);

    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    currentDate.setHours(0, 0, 0, 0);

    // Check if the range exactly matches the current date
    return (
      start.getTime() <= currentDate.getTime() &&
      end.getTime() >= currentDate.getTime()
    );
  }

  datesUpdatedRange($event: any) {

    const startDate = $event.startDate;
    const endDate = $event.endDate;

    this.startDate = startDate?.format("YYYY-MM-DD");
    this.endDate = endDate?.format("YYYY-MM-DD");
  }

  onListScroll() {
    if (this.scrollRef !== undefined) {
      setTimeout(() => {
        this.scrollRef.SimpleBar.getScrollElement().scrollTop =
          this.scrollRef.SimpleBar.getScrollElement().scrollHeight + 1500;
      }, 500);
    }
  }

  selectMonth(value) {
    let data = value.target.value;
    switch (data) {
      case "january":
        this.sassEarning = [
          {
            name: "This month",
            amount: "27",
            revenue: "0.2",
            time: "From previous period",
            month: "Last month",
            previousamount: "$784.04",
            series: [
              {
                name: "series1",
                data: [22, 35, 20, 41, 51, 42, 49, 45, 58, 42, 75, 48],
              },
            ],
          },
        ];
        break;
      case "december":
        this.sassEarning = [
          {
            name: "This month",
            amount: "27",
            revenue: "0.2",
            time: "From previous period",
            month: "Last month",
            previousamount: "$784.04",
            series: [
              {
                name: "series1",
                data: [22, 28, 31, 34, 40, 52, 29, 45, 68, 60, 47, 12],
              },
            ],
          },
        ];
        break;
      case "november":
        this.sassEarning = [
          {
            name: "This month",
            amount: "88",
            revenue: "0.4",
            time: "From previous period",
            month: "Last month",
            previousamount: "$684.04",
            series: [
              {
                name: "series1",
                data: [28, 30, 48, 50, 47, 40, 35, 48, 56, 42, 65, 41],
              },
            ],
          },
        ];
        break;
      case "october":
        this.sassEarning = [
          {
            name: "This month",
            amount: "5",
            revenue: "0.4",
            time: "From previous period",
            month: "Last month",
            previousamount: "$674.04",
            series: [
              {
                name: "series1",
                data: [28, 48, 39, 47, 48, 41, 28, 46, 25, 32, 24, 28],
              },
            ],
          },
        ];
        break;
    }
  }

  sellingProduct(event) {
    let month = event.target.value;
    switch (month) {
      case "january":
        this.sassTopSelling = [
          {
            title: "Product B",
            amount: "42",
            revenue: "0.4",
            list: [
              {
                name: "Product D",
                text: "Neque quis est",
                sales: 41,
                chartVariant: "#34c38f",
              },
              {
                name: "Product E",
                text: "Quis autem iure",
                sales: 14,
                chartVariant: "#556ee6",
              },
              {
                name: "Product F",
                text: "Sed aliquam mauris.",
                sales: 85,
                chartVariant: "#f46a6a",
              },
            ],
          },
        ];
        break;
      case "december":
        this.sassTopSelling = [
          {
            title: "Product A",
            amount: "85",
            revenue: "0.6",
            list: [
              {
                name: "Product A",
                text: "Neque quis est",
                sales: 37,
                chartVariant: "#556ee6",
              },
              {
                name: "Product B",
                text: "Quis autem iure",
                sales: 72,
                chartVariant: "#f46a6a",
              },
              {
                name: "Product C",
                text: "Sed aliquam mauris.",
                sales: 54,
                chartVariant: "#34c38f",
              },
            ],
          },
        ];
        break;
      case "november":
        this.sassTopSelling = [
          {
            title: "Product C",
            amount: "45",
            revenue: "0.8",
            list: [
              {
                name: "Product G",
                text: "Neque quis est",
                sales: 37,
                chartVariant: "#34c38f",
              },
              {
                name: "Product H",
                text: "Quis autem iure",
                sales: 42,
                chartVariant: "#556ee6",
              },
              {
                name: "Product I",
                text: "Sed aliquam mauris.",
                sales: 63,
                chartVariant: "#f46a6a",
              },
            ],
          },
        ];
        break;
      case "october":
        this.sassTopSelling = [
          {
            title: "Product A",
            amount: "385",
            revenue: "0.6",
            list: [
              {
                name: "Product A",
                text: "Neque quis est",
                sales: 37,
                chartVariant: "#f46a6a",
              },
              {
                name: "Product B",
                text: "Quis autem iure",
                sales: 72,
                chartVariant: "#556ee6",
              },
              {
                name: "Product C",
                text: "Sed aliquam mauris.",
                sales: 54,
                chartVariant: "#34c38f",
              },
            ],
          },
        ];
        break;
      default:
        this.sassTopSelling = [
          {
            title: "Product A",
            amount: "85",
            revenue: "0.6",
            list: [
              {
                name: "Product A",
                text: "Neque quis est",
                sales: 37,
                chartVariant: "#556ee6",
              },
              {
                name: "Product B",
                text: "Quis autem iure",
                sales: 72,
                chartVariant: "#34c38f",
              },
              {
                name: "Product C",
                text: "Sed aliquam mauris.",
                sales: 54,
                chartVariant: "#f46a6a",
              },
            ],
          },
        ];
        break;
    }
  }

  dashBoardCounbt() {
    this._uiLoader.start();
    this._dashboardService
      .getDashboardCount(this.dashboardSearchModel)
      .subscribe(
        (response) => {
          if (response.Status === HttpStatus.Success) {
            this._countResponseModel = response?.Data;
            switch (this._countResponseModel?.Status) {
              case 10:
                this.dashboardResponseModel.TotalOpenComplaints =
                  this._countResponseModel?.Total;
                break;
              case 20:
                this.dashboardResponseModel.TotalClosedComplaints =
                  this._countResponseModel?.Total;
                break;
              case 30:
                this.dashboardResponseModel.TotalInProgressComplaints =
                  this._countResponseModel?.Total;
                break;
              case 40:
                this.dashboardResponseModel.TotalReopenComplaints =
                  this._countResponseModel?.Total;
                break;
              default:
                break;
            }
            this._uiLoader.stop();
          } else {
            this._uiLoader.stop();
            this.dashboardResponseModel = null;
          }
        },
        (error) => {
          this._uiLoader.stop();
        }
      );
  }

  getDashBoardDataReports() {
    this._uiLoader.start();
    this._dashboardService
      .getDashBoardData(this.dashboardSearchModel)
      .subscribe(
        (response) => {
          if (response.Status === HttpStatus.Success) {
            this.complaintVolumes = response?.Data.ComplaintVolumns
            this.dashboardResponseModel = response?.Data;
            this.calculateTotals();
            for (
              let i = 0;
              i < this.dashboardResponseModel?.ComplaintAnalysis.length;
              i++
            ) {
              const classificationName =
                this.dashboardResponseModel?.ComplaintAnalysis[i]
                  ?.ClassificationName;
              const complaintCounts =
                this.dashboardResponseModel?.ComplaintAnalysis[i]
                  ?.ComplaintCounts;
              if (classificationName && complaintCounts) {
                this.series.push({
                  name: classificationName,
                  data: complaintCounts,
                });
              }
            }

            this.basicColumChart = {
              chart: {
                height: 350,
                type: "bar",
                toolbar: {
                  show: false,
                },
              },
              plotOptions: {
                bar: {
                  horizontal: false,
                  endingShape: "rounded",
                  columnWidth: "45%",
                },
              },
              dataLabels: {
                enabled: false,
              },
              stroke: {
                show: true,
                width: 2,
                colors: ["transparent"],
              },
              colors: ["#34c38f", "#556ee6", "#f46a6a", "#FFFF00", "#808080"],
              series: this.series,
              xaxis: {
                categories: [
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ],
              },
              yaxis: {
                title: {
                  text: "",
                },
              },
              fill: {
                opacity: 1,
              },
              grid: {
                borderColor: "#f1f1f1",
              },
              tooltip: {
                y: {
                  formatter: (val) => {
                    return "$ " + val + " thousands";
                  },
                },
              },
            };
            this._uiLoader.stop();
          } else {
            this._uiLoader.stop();
            this.basicColumChart = {
              chart: {
                height: 350,
                type: "bar",
                toolbar: {
                  show: false,
                },
              },
              plotOptions: {
                bar: {
                  horizontal: false,
                  endingShape: "rounded",
                  columnWidth: "45%",
                },
              },
              dataLabels: {
                enabled: false,
              },
              stroke: {
                show: true,
                width: 2,
                colors: ["transparent"],
              },
              colors: ["#34c38f", "#556ee6", "#f46a6a", "#FFFF00"],
              series: [
                {
                  name: "Product Quality",
                  data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                },
                {
                  name: "Delivery Issues",
                  data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                },
                {
                  name: "Pricing/Billing",
                  data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                },
                {
                  name: "IT/POS Issues",
                  data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                },
              ],
              xaxis: {
                categories: [
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ],
              },
              yaxis: {
                title: {
                  text: "",
                },
              },
              fill: {
                opacity: 1,
              },
              grid: {
                borderColor: "#f1f1f1",
              },
              tooltip: {
                y: {
                  formatter: (val) => {
                    return "$ " + val + " thousands";
                  },
                },
              },
            };
            this.dashboardResponseModel = null;
          }
        },
        (error) => {
          this.basicColumChart = {
            chart: {
              height: 350,
              type: "bar",
              toolbar: {
                show: false,
              },
            },
            plotOptions: {
              bar: {
                horizontal: false,
                endingShape: "rounded",
                columnWidth: "45%",
              },
            },
            dataLabels: {
              enabled: false,
            },
            stroke: {
              show: true,
              width: 2,
              colors: ["transparent"],
            },
            colors: ["#34c38f", "#556ee6", "#f46a6a", "#FFFF00"],
            series: [
              {
                name: "Product Quality",
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              },
              {
                name: "Delivery Issues",
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              },
              {
                name: "Pricing/Billing",
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              },
              {
                name: "IT/POS Issues",
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              },
            ],
            xaxis: {
              categories: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ],
            },
            yaxis: {
              title: {
                text: "",
              },
            },
            fill: {
              opacity: 1,
            },
            grid: {
              borderColor: "#f1f1f1",
            },
            tooltip: {
              y: {
                formatter: (val) => {
                  return "$ " + val + " thousands";
                },
              },
            },
          };
          this._uiLoader.stop();
        }
      );
  }

  redirectComplaints(statusId: string) {
    this.router.navigate(["complaints"], {
      queryParams: { statusId: statusId },
    });
  }

  onFilterChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedFilter = value;
    // Call your logic to update the data based on the selected filter
    this.applyFilter();
  }

  getStatusClass(status: number): string {
    switch (status) {
      case 10:
        return "badge rounded-pill bg-danger float-start pointer";
      case 20:
        return "badge rounded-pill bg-success float-start pointer";
      case 30:
        return "badge rounded-pill bg-warning float-start pointer";
      case 40:
        return "badge rounded-pill bg-secondary float-start pointer";
      case 50:
        return "badge rounded-pill bg-info float-start pointer";
      default:
        return "";
    }
  }

  getFilterClass(status: number): string {
    switch (status) {
      case 10:
        return "badge rounded-pill bg-danger";
      case 20:
        return "badge rounded-pill bg-success";
      case 30:
        return "badge rounded-pill bg-warning";
      case 40:
        return "badge rounded-pill bg-secondary";
      case 50:
        return "badge rounded-pill bg-info";
      default:
        return "";
    }
  }

  applyFilter() {
    switch (this.selectedFilter) {
      case "day":
        // Filter for the day
        break;
      case "week":
        // Filter for the week
        break;
      case "month":
        // Filter for the month
        break;
      case "year":
        // Filter for the year
        break;
      default:
        break;
    }
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = ("0" + (date.getMonth() + 1)).slice(-2);
    const day = ("0" + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  selectDateRange(period: string, status: number) {
    let startDate: Date;
    let endDate: Date;
    const currentDate = new Date();
    switch (period) {
      case "today":
        startDate = new Date(currentDate.setHours(0, 0, 0, 0));
        endDate = new Date(currentDate.setHours(23, 59, 59, 999));
        break;
      case "week":
        const dayOfWeek = currentDate.getDay();
        startDate = new Date(currentDate);
        // Calculate the difference from Monday (day 1)
        const daysToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
        // Set start date to the previous Monday
        startDate.setDate(currentDate.getDate() - daysToMonday);
        startDate.setHours(0, 0, 0, 0); // Set time to start of the day

        endDate = new Date(startDate);

        // Set end date to the following Sunday
        endDate.setDate(startDate.getDate() + 6);
        endDate.setHours(23, 59, 59, 999); // Set time to the end of the day

        break;
      case "month":
        startDate = new Date(
          currentDate.getFullYear(),
          currentDate.getMonth(),
          1
        );
        endDate = new Date(
          currentDate.getFullYear(),
          currentDate.getMonth() + 1,
          0
        ); // Last day of the month
        endDate.setHours(23, 59, 59, 999);
        break;
      case "year":
        startDate = new Date(currentDate.getFullYear(), 0, 1); // January 1st
        endDate = new Date(currentDate.getFullYear(), 11, 31); // December 31st
        endDate.setHours(23, 59, 59, 999);
        break;
      default:
        return;
    }
    switch (status) {
      case 10:
        this.openPeriod = period;
        break;
      case 20:
        this.closePeriod = period;
        break;
      case 30:
        this.inprogressPeriod = period;
        break;
      case 40:
        this.reopenPeriod = period;
        break;
      default:
        return;
    }

    // Manually format the dates
    const formattedStartDate = this.formatDate(startDate);
    const formattedEndDate = this.formatDate(endDate);
    this.dashboardSearchModel.status = status;
    this.dashboardSearchModel.FromDate = formattedStartDate;
    this.dashboardSearchModel.ToDate = formattedEndDate;
    this.dashBoardCounbt();
  }

  changeYear(val: any) {
    this.dashboardSearchModel.year = val.Text;
    this.getSummaryAnalysiss();
  }

  getSummaryAnalysiss() {
    this._uiLoader.start();
    this._dashboardService
      .getSummaryAnalysiss(this.dashboardSearchModel)
      .subscribe(
        (response) => {
          if (response.Status === HttpStatus.Success) {
            this.summuryAnalysiss = response?.Data;
            this.series = [];
            for (
              let i = 0;
              i < this.summuryAnalysiss?.ComplaintAnalysis.length;
              i++
            ) {
              const classificationName =
                this.summuryAnalysiss?.ComplaintAnalysis[i]?.ClassificationName;
              const complaintCounts =
                this.summuryAnalysiss?.ComplaintAnalysis[i]?.ComplaintCounts;
              if (classificationName && complaintCounts) {
                this.series.push({
                  name: classificationName,
                  data: complaintCounts,
                });
              }
            }
            this.basicColumChart = {
              chart: {
                height: 350,
                type: "bar",
                toolbar: {
                  show: false,
                },
              },
              plotOptions: {
                bar: {
                  horizontal: false,
                  endingShape: "rounded",
                  columnWidth: "45%",
                },
              },
              dataLabels: {
                enabled: false,
              },
              stroke: {
                show: true,
                width: 2,
                colors: ["transparent"],
              },
              colors: ["#34c38f", "#556ee6", "#f46a6a", "#FFFF00", "#808080"],
              series: this.series,
              xaxis: {
                categories: [
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ],
              },
              yaxis: {
                title: {
                  text: "",
                },
              },
              fill: {
                opacity: 1,
              },
              grid: {
                borderColor: "#f1f1f1",
              },
              tooltip: {
                y: {
                  formatter: (val) => {
                    return "$ " + val + " thousands";
                  },
                },
              },
            };
            this._uiLoader.stop();
          } else {
            this._uiLoader.stop();
            this.basicColumChart = {
              chart: {
                height: 350,
                type: "bar",
                toolbar: {
                  show: false,
                },
              },
              plotOptions: {
                bar: {
                  horizontal: false,
                  endingShape: "rounded",
                  columnWidth: "45%",
                },
              },
              dataLabels: {
                enabled: false,
              },
              stroke: {
                show: true,
                width: 2,
                colors: ["transparent"],
              },
              colors: ["#34c38f", "#556ee6", "#f46a6a", "#FFFF00"],
              series: [
                {
                  name: "Product Quality",
                  data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                },
                {
                  name: "Delivery Issues",
                  data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                },
                {
                  name: "Pricing/Billing",
                  data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                },
                {
                  name: "IT/POS Issues",
                  data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                },
              ],
              xaxis: {
                categories: [
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ],
              },
              yaxis: {
                title: {
                  text: "",
                },
              },
              fill: {
                opacity: 1,
              },
              grid: {
                borderColor: "#f1f1f1",
              },
              tooltip: {
                y: {
                  formatter: (val) => {
                    return "$ " + val + " thousands";
                  },
                },
              },
            };
            this.dashboardResponseModel = null;
          }
        },
        (error) => {
          this.basicColumChart = {
            chart: {
              height: 350,
              type: "bar",
              toolbar: {
                show: false,
              },
            },
            plotOptions: {
              bar: {
                horizontal: false,
                endingShape: "rounded",
                columnWidth: "45%",
              },
            },
            dataLabels: {
              enabled: false,
            },
            stroke: {
              show: true,
              width: 2,
              colors: ["transparent"],
            },
            colors: ["#34c38f", "#556ee6", "#f46a6a", "#FFFF00"],
            series: [
              {
                name: "Product Quality",
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              },
              {
                name: "Delivery Issues",
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              },
              {
                name: "Pricing/Billing",
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              },
              {
                name: "IT/POS Issues",
                data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              },
            ],
            xaxis: {
              categories: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ],
            },
            yaxis: {
              title: {
                text: "",
              },
            },
            fill: {
              opacity: 1,
            },
            grid: {
              borderColor: "#f1f1f1",
            },
            tooltip: {
              y: {
                formatter: (val) => {
                  return "$ " + val + " thousands";
                },
              },
            },
          };
          this._uiLoader.stop();
        }
      );
  }

  navigateToUser() {
    this.router.navigate(["/user-management/users"]);
  }

  //#endregion
}
