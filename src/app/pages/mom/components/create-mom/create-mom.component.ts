import { Component, Inject, OnDestroy, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MomInterface, MOM_SERVICE } from "../../services/mom.interface";
import { HttpStatus } from "src/app/core/models/http-status";
import { DropdownListModel } from "../../model/dropdown-list.model";
import { MomModel } from "../../model/mom.model";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import * as ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { Auth_SERVICE, AuthenticationInterface } from "src/app/account/auth/services/auth.interface";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { UserModel } from "../../model/user.model";

@Component({
  selector: "app-create-mom",
  templateUrl: "./create-mom.component.html",
  styleUrls: ["./create-mom.component.scss"],
})
export class CreateMomComponent implements OnInit, OnDestroy {

  //#region Fields

  loadingButton: boolean = false;
  DiscussionPoint: any;
  WorkStatus: any;
  Remarks: any;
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
  statusSelected: string = "20";
  isStoreOnly: boolean = false;
  isDiscissionsReqiured: boolean = false;
  FRNOwner = [
    { Text: "Absent", Value: "Absent" },
    { Text: "Present", Value: "Present" },
  ];
  _storeList: any;
  model: any;
  modalRef: BsModalRef;
  @ViewChild("confirmModal") confirmModal: any;
  // dropdownListModel: DropdownListModel = new DropdownListModel();
  AvilableFPRModel: Array<SelectListItem> = new Array<SelectListItem>();
  AvilableStoreModel: Array<SelectListItem> = new Array<SelectListItem>();
  AvailableWorkStatus: Array<SelectListItem> = new Array<SelectListItem>();;
  AvilableSupervisorList: Array<SelectListItem> = new Array<SelectListItem>();

  availableStoreWiseManagers: Array<SelectListItem> = new Array<SelectListItem>();
  createMomModel: MomModel = new MomModel();
  userModel: UserModel = new UserModel();
  isEdit: boolean;
  index: number;
  isStoreLogin: any;
  userId: number;

  //#endregion

  //#region Constructor

  constructor(
    private fb: FormBuilder,
    @Inject(MOM_SERVICE) private _momService: MomInterface,
    private router: Router,
    private toaster: ToastrService,
    private _modalService: BsModalService,
    @Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface
  ) { }

  //#endregion

  //#region Properties

  get f() {
    return this.momFormGroup.controls;
  }

  //#endregion

  //#region  Utitilies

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
    const selectedStatus = this.AvailableWorkStatus.find(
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

  //#region Methods

  ngOnInit(): void {
    this.momFormGroup = this.fb.group({
      supervisor: ["", Validators.required],
      StoreName: ["", Validators.required],
      Aom: [0,],
      MeetingDate: ["", Validators.required],
      FPRControl: [],
      FRNOwner: [""],
      Attendes: [[]],
    });
    this.getDropdownList();
    this.WorkStatus = this.statusSelected;
    const user = this.authenticationService.getCurrentuser();
    this.userId = user.Id
    this.getUserDetailsById();
  }

  getUserDetailsById() {
    this._momService.getUserById(this.userId).subscribe(response => {
      if (response.Status == HttpStatus.Success) {
        this.userModel = response.Data;
        this.momFormGroup.get('StoreName').setValue(this.userModel.StoreIds[0].toString());
        if (this.userModel.IsStore) {
          this.momFormGroup.get('StoreName').disable()
        }
      }
    }, error => {
      console.log(error);

    });
  }

  getHtmlContent() {
    if (this.editorInstance) {
      this.editorHtml = this.editorInstance.getData(); // Get the HTML content
    }
  }

  onEditorReady(editor: any) {
    this.editorInstance = editor;
  }

  discardChanges(confirmModal: TemplateRef<any>) {
    this.modalRef = this._modalService.show(confirmModal, {
      backdrop: "static",
      keyboard: false,
      class: "modal-dialog-centered modal-md",
    });
  }

  confirmDiscrad() {
    if (this.momFormGroup.valid && this.discussionArray.length > 0) {
      this.onSubmit();
    } else {
      this.modalRef?.hide();
    }
  }

  getDropdownList() {
    this._momService.getAllDropdownList().subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {
          this.AvailableWorkStatus =
            res.Data.AvailableWorkStatus;
          this.AvilableStoreModel =
            res.Data.AvailableStoreList;
          this.AvilableFPRModel = res.Data.AvailableFPRList;
          this.AvilableSupervisorList =
            res.Data.AvilableSupervisorList;
          if (res.Data.StoreId) {
            this.momFormGroup
              .get("StoreName")
              .setValue(res.Data.StoreId.toString());
            if (this.momFormGroup.get("StoreName").value > 0) {
              this.isStoreLogin = true;
              this.getManagers(res.Data.StoreId);

              this.momFormGroup
                .get("Aom")
                .setValue(res.Data.ManagerId.toString());
              this.momFormGroup
                .get("supervisor")
                .setValue(res.Data.SupervisorId.toString());
            } else {
              this.isStoreLogin = false;
            }
          }
        } else {
          this.toaster.error(res.Message);
        }
      },
      (error) => {
        this.toaster.error(error);
      }
    );
  }

  getManagers(obj: SelectListItem | number) {

    const id = typeof obj === "number"
    ? obj
    : typeof obj === "string"
      ? parseInt(obj)
      : parseInt(obj?.Value);

      this.momFormGroup.get("Aom").setValue("");
    this.momFormGroup.get("Aom").updateValueAndValidity();

    debugger
    this._momService.getAomDropdownList(id).subscribe(
      (res) => {
        if (res.Status === HttpStatus.Success) {
          this.availableStoreWiseManagers = res.Data;
        } else {
          console.error("Failed to fetch data");
        }
      },
      (error) => {
        console.error("Error fetching data:", error);
      }
    );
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

  addField() {
    this.isDiscissionsReqiured = true;
    this.getHtmlContent();
    this.Remarks = this.editorInstance.getData();

    if (
      this.isEdit &&
      this.index !== undefined &&
      this.DiscussionPoint
    ) {
      this.discussionArray[this.index] = {
        Points: this.DiscussionPoint,
        WorkStatusId: this.AvailableWorkStatus.find(
          (status) => status.Value == this.WorkStatus
        )?.Text,
        Remarks: this.Remarks,
        PlainText: this.getPlainText(),
      };
      this.isEdit = false;
    } else if (this.DiscussionPoint && this.Remarks) {
      this.discussionArray.push({
        Points: this.DiscussionPoint,
        WorkStatusId: this.AvailableWorkStatus.find(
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
    this.WorkStatus = "";
    this.Remarks = "";
    this.isEdit = false;
    this.isDiscissionsReqiured = false;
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
    this.WorkStatus = this.AvailableWorkStatus.find(
      (status) => status.Text == this.discussionArray[i].WorkStatusId
    )?.Value;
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

    momModel.fprId = this.momFormGroup.get("FPRControl").value ?? 0;

    momModel.frnOwner = this.momFormGroup.get("FRNOwner").value;

    momModel.meetingDate = this.momFormGroup.get("MeetingDate").value;

    momModel.AOMId = this.momFormGroup.get("Aom").value ?? 0;

    momModel.attendees = this.momFormGroup
      .get("Attendes")
      .value?.map((ob) => ob.value)
      .join(",");

    for (let index = 0; index < this.discussionArray.length; index++) {
      this.updateWorkStatus(this.discussionArray[index].WorkStatusId);
    }

    momModel.DiscussionPoints = this.discussionArray;

    this._momService.createMom(momModel).subscribe(
      (res) => {
        if (res.Status == HttpStatus.Success) {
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

  ngOnDestroy(): void {
    this.modalRef?.hide();
  }

  //#endregion
}
