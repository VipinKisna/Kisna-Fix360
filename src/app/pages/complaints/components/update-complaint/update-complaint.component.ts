import { Component, ElementRef, HostListener, Inject, OnInit, ViewChild } from "@angular/core";
import { BsModalService } from "ngx-bootstrap/modal";
import { COMPLAINT_SERVICE, ComplaintInterface } from "../../services/complaints.interface";
import { HttpStatus } from "src/app/core/models/http-status";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { ComplaintFormModel } from "../../model/complaint-form.model";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { ComplaintList } from "../../model/complaint-response-model";
import { User } from "src/app/core/models/user.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { Validators } from "@angular/forms";
import { ComplaintSearchModel } from "../../model/complaint-search-model";

@Component({
  selector: "app-update-complaint",
  templateUrl: "./update-complaint.component.html",
  styleUrls: ["./update-complaint.component.scss"],
})
export class UpdateComplaintComponent implements OnInit {

  //#region Fields

  complaintId: number;
  complaintDetails: ComplaintList;
  submitted: boolean;
  adminReply: boolean;
  selectedValue: any = null;
  isStatusClosed: boolean = false;
  selectedType: any = null;
  selectedSubValue: any = null;
  _typeList: Array<SelectListItem> = [];
  _subCategroyDropdownList: Array<SelectListItem> = [];
  _categroyDropdownList: Array<SelectListItem> = [];
  searchModel: ComplaintSearchModel = new ComplaintSearchModel();
  complaintUpdateFormGroup: ComplaintFormModel;
  showScannerFields: boolean;
  removeCategories: boolean;
  userDetails: User;

  _priorityList = [
    { Value: '10', Text: 'High' },
    { Value: '20', Text: 'Medium' },
    { Value: '30', Text: 'Low' },
  ]
  _status = [
    { Value: "10", Text: 'Open' },
    { Value: "20", Text: 'Closed' },
  ]
  _rating = [
    { Value: '0', Text: 'Select' },
    { Value: 1, Text: '1' },
    { Value: 2, Text: '2' },
    { Value: 3, Text: '3' },
    { Value: 4, Text: '4' },
    { Value: 5, Text: '5' },
  ];
  showMainCat: string;
  isStore: any;
  isAvailableStatusId: string;
  fileClosedValidationError: string;
  isDisabled: boolean;

  // drag-drop
  selectedFiles: File[] = [];
  isDragging = false;
  isHovering = false;
  maxFileSizeMB = 2;
  allowedFileTypes: string[] = ['application/pdf', 'image/png', 'image/jpeg'];  // Allowed file types
  fileValidationError: string | null = null;
  @ViewChild('fileInput') fileInput!: ElementRef;

  //#endregion

  //#region Constructor

  constructor(
    private _uiLoader: NgxUiLoaderService,
    private _toastrService: ToastrAlertService,
    @Inject(COMPLAINT_SERVICE) private _complaintService: ComplaintInterface,
    private modalService: BsModalService,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
  ) { }

  //#endregion

  //#region Properties

  get f() {
    return this.complaintUpdateFormGroup.controls;
  };

  get fileUrl(): string[] {
    let result;
    if (this.complaintDetails) {
      result = this.complaintDetails.FileUrl;
    }
    return result;
  };

  //#endregion

  //#region Utilities

  private validateAndHandleFiles(files: FileList) {
    const invalidFiles: string[] = [];
    const oversizedFiles: string[] = [];
    const validFiles: File[] = [];

    Array.from(files).forEach((file) => {
      if (!this.allowedFileTypes.includes(file.type)) {
        invalidFiles.push(file.name);
        return;
      }

      if (file.size > this.maxFileSizeMB * 1024 * 1024) {
        oversizedFiles.push(file.name);
        return;
      }

      if (!this.isFileAlreadySelected(file)) {
        validFiles.push(file);
        this.fileValidationError = ''
      }
    });

    if (invalidFiles.length > 0) {
      this.fileValidationError = `Invalid file type: ${invalidFiles.join(
        ', '
      )}. Please upload only JPG or PNG pdf files.`;
    }

    if (oversizedFiles.length > 0) {
      this.fileValidationError = `${oversizedFiles.join(
        ', '
      )} Please upload a file that is up to 2MB in size.`;
    }

    if (validFiles.length > 0) {
      this.complaintUpdateFormGroup.closedAttachmentFile = [...this.complaintUpdateFormGroup.closedAttachmentFile, ...validFiles];
    }
  }

  private isFileAlreadySelected(file: File): boolean {
    return this.selectedFiles.some(
      (f) =>
        f.name === file.name &&
        f.size === file.size &&
        f.lastModified === file.lastModified
    );
  }

  private resetSelection() {
    this.complaintUpdateFormGroup.get("ClassificationHeadId").setValue(0);
    this.complaintUpdateFormGroup.get("ClassificationSubHeadId").setValue(0);
    this._subCategroyDropdownList = [];
    this._categroyDropdownList = [];
  }
  

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.searchModel = new ComplaintSearchModel();
    this.complaintUpdateFormGroup = new ComplaintFormModel();
    this.userDetails = this._userAuthService.authenticatedUser;
    this.complaintUpdateFormGroup.setStatusValidator();
    this.getComplaintDetails();
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  getComplaintDetails() {
    this._complaintService.getComplaintDetailsById(this.complaintId).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this.complaintDetails = response?.Data;
        this.isStore = response?.Data?.IsStore;;

        if (this.complaintDetails.Status == 30) {
          this._status = [
            { Value: "30", Text: 'In Progress' },
            { Value: "20", Text: 'Closed' },
          ]
        }

        this._typeList = response?.Data?.AvilableClassificationList;
        this._categroyDropdownList = response?.Data?.AvilableClassificationHeadList;
        this._categroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService));
        this._subCategroyDropdownList = response?.Data?.AvilableClassificationSubHeadList;
        this._subCategroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService));
        this.complaintUpdateFormGroup.setControlValues(this.complaintDetails);
        this.complaintUpdateFormGroup.makeAllReadonly(this.complaintDetails);
        this.checkStatus(this.complaintDetails.Status.toString());
        const defaultType = this._typeList.find(type => type?.Value === this.complaintDetails?.ClassificationId.toString());
        this.openCategoryDropDown(defaultType);
        this.selectedType = defaultType ? defaultType.Value : null;
        this.showMainCat = defaultType ? defaultType.Text : null;
      }
    });
  }

  openCategoryDropDown(type: SelectListItem) {
    this.selectedType = type.Value;

    if (type.Text.trim() == "Product Quality") {
      this.showScannerFields = true;
      this.complaintUpdateFormGroup.get('Bag').setValidators([Validators.required]);
    } else {
      this.showScannerFields = false;
      this.complaintUpdateFormGroup.get('Bag').clearValidators();
    }
    this.complaintUpdateFormGroup.get('Bag').updateValueAndValidity();


    if (type.Text.trim() == "Other") {
      this.removeCategories = true;
      this.complaintUpdateFormGroup.get('ClassificationHeadId').clearValidators();
      this.complaintUpdateFormGroup.get('ClassificationSubHeadId').clearValidators();
    }
    else {
      this.removeCategories = false;
    }
    this.complaintUpdateFormGroup.get('ClassificationHeadId').updateValueAndValidity();
    this.complaintUpdateFormGroup.get('ClassificationSubHeadId').updateValueAndValidity();
    this.resetSelection();
    this.searchModel.HeadId = parseInt(type?.Value);
    this.loadCategoryData();
  }

  loadCategoryData() {
    this._complaintService.getAllComplaintsClarifications(this.searchModel).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this._categroyDropdownList = response?.Data;  // Set category data
        this._categroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService))
        if (this.complaintDetails) {
          this.complaintUpdateFormGroup.get('ClassificationHeadId').setValue(this.complaintDetails?.ClassificationHeadId.toString());
          this.searchModel.HeadId = this.complaintDetails?.ClassificationHeadId;
          this.loadSubCategoryData();
          this.complaintUpdateFormGroup.get('ClassificationSubHeadId').setValue(this.complaintDetails?.ClassificationSubHeadId.toString());
        }

      }
    });
  }

  onChangeCategory(event) {
    this.complaintUpdateFormGroup.get("ClassificationSubHeadId").setValue(null);
    this._subCategroyDropdownList = [];
    this.searchModel.HeadId = parseInt(event?.Value);
    this.loadSubCategoryData();
  }

  loadSubCategoryData() {
    this._complaintService.getAllComplaintsClarifications(this.searchModel).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this._subCategroyDropdownList = response?.Data;
        this._subCategroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService))
      }
    });
  }

  onCloseAttachmentFileSelected(event: any) {
    const files: FileList = event.target.files;
    const selectedFiles = Array.from(files);
    let invalidFiles = [];
    let oversizedFiles = [];

    this.fileClosedValidationError = null;

    selectedFiles.forEach((file) => {
      if (!this.allowedFileTypes.includes(file.type)) {
        invalidFiles.push(file.name);
      }

      if (file.size > 2 * 1024 * 1024) {
        oversizedFiles.push(file.name);
      }
    });

    if (invalidFiles.length > 0) {
      this.fileClosedValidationError = `Invalid file type: ${invalidFiles.join(', ')}. Please upload valid files (PNG, JPG, PDF).`;
      return;
    }

    if (oversizedFiles.length > 0) {
      this.fileClosedValidationError = `${oversizedFiles.join(', ')}. Please upload a file that is up to 2MB in size.`;
      return;
    }

    if (this.complaintUpdateFormGroup.closedAttachmentFile) {
      this.complaintUpdateFormGroup.closedAttachmentFile = [...this.complaintUpdateFormGroup.closedAttachmentFile, ...selectedFiles];
    } else {
      this.complaintUpdateFormGroup.closedAttachmentFile = selectedFiles;
    }
  }

  onSubmit() {
    this.submitted = true;
    this.isDisabled = true;
    let statusId = parseInt(this.complaintUpdateFormGroup.get('Status').value);

    if (this.complaintUpdateFormGroup.invalid) {
      this.isDisabled = false;
      return;
    }

    let formData = this.complaintUpdateFormGroup.getFormData();
    formData.append('UserId', this.userDetails?.Id.toString());
    this._uiLoader.start();

    let updateRequest = statusId == 20 ? this._complaintService.closeComplaint(formData) : this._complaintService.updateComplaint(formData);
    updateRequest.subscribe(response => {
      if (response.Status != HttpStatus.Success) {
        this._uiLoader.stop();
        this._toastrService.error(response.Message, 'ALERT.SWAL.ERROR.USER');
        return;
      }
      this._toastrService.success(response.Message, 'User');
      this.closeModel();
      this._uiLoader.stop();
    }, error => {
      this._toastrService.error(error, 'ALERT.SWAL.ERROR.USER');
      this.isDisabled = false;

    });
  }

  closeModel() {
    this.modalService.hide();
    this.isDisabled = false;
  }

  checkStatus(val: any) {
    // checkStatus
    if (val.Value == "20" || val == "20") {
      this.isStatusClosed = true;
      this.adminReply = true;
      this.complaintUpdateFormGroup.get('AdminDescription').setValue('');
      this.complaintUpdateFormGroup.get('AdminDescription').setValidators([Validators.required]);
    }
    else {
      this.adminReply = false;
      this.isStatusClosed = false;
      this.complaintUpdateFormGroup.get('AdminDescription').clearValidators();
      this.complaintUpdateFormGroup.get('Feedback').setValue(this.complaintDetails.Feedback);
      this.complaintUpdateFormGroup.get('FeedbackRank').setValue(this.complaintDetails.FeedbackRank);
      this.complaintUpdateFormGroup.get('AdminDescription').setValue(this.complaintDetails.AdminDescription);
    }
    this.complaintUpdateFormGroup.get('AdminDescription').updateValueAndValidity();
  }

  onFileSelected(event: any) {
    const files: FileList = event.target.files;
    this.validateAndHandleFiles(files);
    this.fileInput.nativeElement.value = '';
  }

  @HostListener('dragover', ['$event']) onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  @HostListener('dragleave', ['$event']) onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  @HostListener('drop', ['$event']) onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    if (event.dataTransfer?.files) {
      this.validateAndHandleFiles(event.dataTransfer.files);
    }
  }

  @HostListener('window:paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    if (this.isHovering && event.clipboardData?.files.length) {
      const pastedFiles = event.clipboardData.files;
      const dataTransfer = new DataTransfer();
      Array.from(pastedFiles).forEach((file) => dataTransfer.items.add(file));
      this.validateAndHandleFiles(dataTransfer.files);
      event.preventDefault();
    }
  }

  onDropZoneEnter() {
    this.isHovering = true;
  }

  onDropZoneLeave() {
    this.isHovering = false;
  }

  removeFile(index: number) {
    this.complaintUpdateFormGroup.closedAttachmentFile.splice(index, 1);
  }

  formatSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  getFileIcon(file: File): string {
    return file.type.startsWith('image/') ? 'fa-file-image' : 'fa-file';
  }

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  //#endregion
}
