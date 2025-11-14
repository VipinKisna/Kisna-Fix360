import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MomInterface, MOM_SERVICE } from "../../services/mom.interface";
import { ToastrService } from "ngx-toastr";
import { ActivatedRoute, Router } from "@angular/router";
import { HttpStatus } from "src/app/core/models/http-status";
import { MomModel } from "../../model/mom.model";
import { DropdownListModel } from "../../model/dropdown-list.model";
import dayjs from "dayjs";
import { NgxUiLoaderService } from "ngx-ui-loader";
import * as ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { Auth_SERVICE, AuthenticationInterface } from "src/app/account/auth/services/auth.interface";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { UserModel } from "../../model/user.model";

@Component({
  selector: "app-mom-edit",
  templateUrl: "./mom-edit.component.html",
  styleUrls: ["./mom-edit.component.scss"],
})
export class MomEditComponent {

  //#region Fields

  loadingButton: boolean = false;
  DiscussionPoint: any;
  WorkStatus: any;
  Remarks: any;
  isDiscissionsReqiured: boolean = false;
  discussionArray: any[] = [];
  public Editor = ClassicEditor;
  public editorContent: string = "";
  public editorHtml: string = "";
  public editorConfig = {
    toolbar: [
      "heading",
      "|",
      "bold",
      "italic",
      "underline",
      "bulletedList",
      "numberedList",
      "|",
      "link",
      "undo",
      "redo",
    ],
  };
  plainText: string;
  private editorInstance: any;
  momFormGroup: FormGroup;
  submitted: any;
  _storeList: any;
  statusSelected: string = "20";
  model: any;
  dropdownListModel: DropdownListModel = new DropdownListModel();
  availableStoreWiseManagers: Array<SelectListItem> = new Array<SelectListItem>();
  createMomModel: MomModel = new MomModel();
  userModel: UserModel = new UserModel();
  isEdit: boolean;
  index: number;
  momId: number;
  userId: number;
  FRNOwner = [
    { Text: "Absent", Value: "Absent" },
    { Text: "Present", Value: "Present" },
  ];

  //#endregion

  //#region Constructor

  constructor(
    private fb: FormBuilder,
    @Inject(MOM_SERVICE) private _momService: MomInterface,
    private router: Router,
    private _uiLoader: NgxUiLoaderService,
    private toaster: ToastrService,
    private activatedRoute: ActivatedRoute,
    @Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface
  ) {
    this.activatedRoute.queryParamMap.subscribe((res) => {
      this.momId = parseInt(res.get("id"));
    });
  }

  //#endregion

  //#region Properties

  get f() {
    return this.momFormGroup.controls;
  }

  //#endregion

  //#region Utilities

  private getPlainText(): string {
    if (this.editorInstance) {
      const htmlContent = this.editorInstance.getData();
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = htmlContent;

      const plainTextArray: string[] = [];
      tempDiv.childNodes.forEach((node) => {
        if (node.nodeName === "UL" || node.nodeName === "OL") {
          node.childNodes.forEach((child) => {
            if (child.nodeName === "LI") {
              plainTextArray.push(child.textContent?.trim() || "");
            }
          });
        } else {
          plainTextArray.push(node.textContent?.trim() || "");
        }
      });

      this.plainText = plainTextArray.filter(Boolean).join(", ");
    }
    return this.plainText;
  }

  private updateWorkStatus(selectedText: string): void {
    const selectedStatus = this.dropdownListModel.AvailableWorkStatus.find(
      (status) => status.Text == selectedText
    );
    if (selectedStatus) {
      const selectedValue = selectedStatus.Value;

      this.discussionArray = this.discussionArray.map((item) => {
        if (item.WorkStatusId == selectedStatus.Text) {
          return {
            ...item,
            WorkStatusId: parseInt(selectedValue),
          };
        }
        return item;
      });

    }
  }

  //#endregion

  //#region  Methods

  ngOnInit(): void {
    this.momFormGroup = this.fb.group({
      supervisor: ["", Validators.required],
      StoreName: ["", Validators.required],
      Aom: [],
      MeetingDate: ["", Validators.required],
      Fpr: [""],
      FRNOwner: [""],
      Attendes: [[]],
      CreatedBy: []
    });
    const user = this.authenticationService.getCurrentuser();
    this.userId = user.Id

    this.getDropdownList();
    this.getMomById();
    this.WorkStatus = this.statusSelected;
  }

  getUserDetailsById() {
    this._momService.getUserById(this.userId).subscribe(response => {
      if (response.Status == HttpStatus.Success) {
        this.userModel = response.Data;
        if (this.userModel.IsStore) {
          this.momFormGroup.get("StoreName").disable();
        }
      }
    }, error => {
      console.log(error);

    });
  }

  getMomById() {
    this._uiLoader.start();
    this._momService.getMomByID(this.momId).subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {
          const meetingDate = dayjs(res.Data?.MeetingDate);
          const formattedMeetingDate = meetingDate.format("YYYY-MM-DD");
          this._uiLoader.stop();

          if (res.Data.Attendees) {
            this.momFormGroup.get("Attendes").setValue(res.Data.Attendees?.split(",").map((name: string) => ({
              label: name.trim(),
              Value: name.trim(),
            })),);
          }
          this.getManagers(res.Data.StoreId);
          this.discussionArray = res.Data.DiscussionPoints;
          this.momFormGroup.patchValue({
            supervisor: res.Data.SupervisorId.toString(),
            StoreName: res.Data.StoreId.toString(),
            Aom: res.Data?.AOMId?.toString(),
            Fpr: res.Data.FPRId.toString(),
            MeetingDate: formattedMeetingDate,
            CreatedBy: res.Data?.CreatedBy

          });

          this.momFormGroup.get("FRNOwner")?.setValue(res.Data.FRNOwner);
          this.getUserDetailsById();

        } else {
          this._uiLoader.stop();
          this.toaster.error(res.Message);
        }
      },
      (error) => {
        this._uiLoader.stop();
        this.toaster.error(error);
      }
    );
  }

  getDropdownList() {
    this._momService.getAllDropdownList().subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {
          this.dropdownListModel.AvailableWorkStatus =
            res.Data.AvailableWorkStatus;
          this.dropdownListModel.AvilableStoreModel =
            res.Data.AvailableStoreList;
          this.dropdownListModel.AvilableFPRModel = res.Data.AvailableFPRList;
          this.dropdownListModel.AvilableSupervisorList =
            res.Data.AvilableSupervisorList;
        } else {
        }
      },
      (error) => { }
    );
  }

  getHtmlContent() {
    if (this.editorInstance) {
      this.editorHtml = this.editorInstance.getData(); // Get the HTML content
    }
  }

  onEditorReady(editor: any) {
    this.editorInstance = editor;
  }

  getManagers(id: number) {

    this.momFormGroup.get("Aom").setValue("");
    this.momFormGroup.get("Aom").updateValueAndValidity();

    this._momService.getAomDropdownList(id).subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {
          this.availableStoreWiseManagers = res.Data;
        } else {
          this.toaster.error(res.Message);
        }
      },
      (error) => {
        this.toaster.error(error);
      }
    );
  }

  addField() {
    this.isDiscissionsReqiured = true;

    this.getHtmlContent();
    this.Remarks = this.editorInstance.getData();
    if (this.isEdit && this.index !== undefined && this.DiscussionPoint && this.Remarks) {

      this.discussionArray[this.index] = {
        Points: this.DiscussionPoint,
        WorkStatusId: this.dropdownListModel.AvailableWorkStatus.find(
          (status) => status.Value == this.WorkStatus
        )?.Text,
        Remarks: this.Remarks,
        PlainText: this.getPlainText(),
      };
      this.isEdit = false;
    } else if (this.DiscussionPoint && this.Remarks) {

      this.discussionArray.push({
        Points: this.DiscussionPoint,
        WorkStatusId: this.dropdownListModel.AvailableWorkStatus.find(
          (status) => status.Value == this.WorkStatus
        )?.Text,
        Remarks: this.Remarks,
        PlainText: this.getPlainText(),
      });
      this.DiscussionPoint = "";
      this.Remarks = "";
      this.editorContent = "";
      this.plainText = "";
      this.isDiscissionsReqiured = false;
    }

    if (this.editorInstance) {
      this.editorInstance.setData("");
    }
    this.WorkStatus = this.statusSelected;
  }

  resetField() {
    this.DiscussionPoint = "";
    this.WorkStatus = this.statusSelected;
    this.isDiscissionsReqiured = false;
    this.Remarks = "";
    this.isEdit = false;
    this.index = 0;
    this.editorContent = "";
    this.plainText = "";
    if (this.editorInstance) {
      this.editorInstance.setData("");
    }
  }

  editField(i: number) {
    this.isEdit = true;
    this.index = i;

    this.DiscussionPoint = this.discussionArray[i].Points;
    this.WorkStatus = this.dropdownListModel.AvailableWorkStatus.find(
      (status) => status.Text == this.discussionArray[i].WorkStatusId
    )?.Value;
    if (!this.WorkStatus) {
      this.WorkStatus = this.dropdownListModel.AvailableWorkStatus.find(status => status.Value == this.discussionArray[i].WorkStatusId)?.Value
    }
    this.Remarks = this.discussionArray[i].Remarks;

    if (this.editorInstance) {
      this.editorInstance.setData(this.discussionArray[i].Remarks);
    }

  }

  removeField(i: number) {
    if (confirm("Are you sure you want to delete this Point?")) {
      this.discussionArray.splice(i, 1);
      this.editorContent = "";
      if (this.editorInstance) {
        this.editorInstance.setData("");
      }
    }
  }

  addOption = (name: string) => {
    let splitItem = name.split(",");
    return { label: splitItem[0], value: splitItem[0] };
  }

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

  onSubmit() {
    if (this.momFormGroup.invalid || this.discussionArray.length == 0) {
      this.submitted = true;
      return;
    }
    let momModel = new MomModel();
    momModel.supervisorId = parseInt(
      this.momFormGroup.get("supervisor").value
    );
    momModel.storeId = parseInt(this.momFormGroup.get("StoreName").value);

    momModel.fprId = parseInt(this.momFormGroup.get("Fpr").value);

    momModel.frnOwner = this.momFormGroup.get("FRNOwner").value;

    momModel.meetingDate = this.momFormGroup.get("MeetingDate").value;
    momModel.AOMId = parseInt(this.momFormGroup.get("Aom").value);
    momModel.CreatedById = parseInt(this.momFormGroup.get("CreatedBy").value)
    momModel.attendees = this.momFormGroup
      .get("Attendes")
      .value?.map((ob) => ob.value)
      .join(",");
    momModel.Id = this.momId;

    for (let index = 0; index < this.discussionArray.length; index++) {
      this.updateWorkStatus(this.discussionArray[index].WorkStatusId);
    }
    momModel.DiscussionPoints = this.discussionArray;
    this._momService.updateMom(momModel).subscribe(
      (res) => {
        if (res.Status == HttpStatus.Success) {
          this.toaster.success(res.Message);
          this.router.navigate(["/mom"]);
        } else {
          this.toaster.success(res.Message);
        }
      },
      (error) => {
        this.toaster.success(error);
      }
    );
  }

  //#endregion
}
