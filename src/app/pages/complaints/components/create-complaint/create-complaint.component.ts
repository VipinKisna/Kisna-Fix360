import { Component, ElementRef, HostListener, Inject, OnInit, ViewChild } from "@angular/core";
import { BsModalService } from "ngx-bootstrap/modal";
import { COMPLAINT_SERVICE, ComplaintInterface } from "../../services/complaints.interface";
import { HttpStatus } from "src/app/core/models/http-status";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { ComplaintFormModel } from "../../model/complaint-form.model";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { User } from "src/app/core/models/user.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { Validators } from "@angular/forms";
import { ComplaintSearchModel } from "../../model/complaint-search-model";

@Component({
  selector: "app-create-complaint",
  templateUrl: "./create-complaint.component.html",
  styleUrls: ["./create-complaint.component.scss"],
})
export class CreateComplaintComponent implements OnInit {

  //#region Fields

  submitted: boolean;
  selectedValue: any = null;
  selectedType: any = null;
  selectedSubValue: any = null;
  _typeList: Array<SelectListItem> = [];
  _subCategroyDropdownList: Array<SelectListItem> = [];
  _categroyDropdownList: Array<SelectListItem> = [];
  searchModel: ComplaintSearchModel = new ComplaintSearchModel();
  complaintFormGroup: ComplaintFormModel;
  userDetails: User;
  _priorityList = [
    { Value: '0', Text: 'Select' },
    { Value: '10', Text: 'High' },
    { Value: '20', Text: 'Medium' },
    { Value: '30', Text: 'Low' },
  ]
  showScannerFields: boolean;
  removeCategories: boolean;
  _storeList: Array<SelectListItem> = new Array<SelectListItem>();
  isDisabled: boolean;
  // drag-drop
  selectedFiles: File[] = [];
  isDragging = false;
  isHovering = false;
  maxFileSizeMB = 2;
  allowedFileTypes: string[] = ['application/pdf', 'image/png', 'image/jpeg'];
  fileValidationError: string | null = null;
  @ViewChild('fileInput') fileInput!: ElementRef;

  //#endregion

  //#region Constructor

  constructor(private _uiLoader: NgxUiLoaderService,
    private _toastrService: ToastrAlertService,
    @Inject(COMPLAINT_SERVICE) private _groupService: ComplaintInterface,
    private modalService: BsModalService,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
  ) { }

  //#endregion

  //#region Properties

  get f() {
    return this.complaintFormGroup.controls;
  }

  //#endregion

  //#region Utilities

  private openCategoryDropDown(type: SelectListItem) {
    this.submitted = false;
    this.selectedType = type;
    if (type.Text.trim() == "Product Quality") {
      this.showScannerFields = true;
      this.complaintFormGroup.get('Bag').setValidators([Validators.required]);
    } else {
      this.showScannerFields = false;
      this.complaintFormGroup.get('Bag').clearValidators();
    }
    this.complaintFormGroup.get('Bag').updateValueAndValidity();
    if (type.Text.trim() == "Other") {
      this.removeCategories = true;
      this.complaintFormGroup.get('ClassificationHeadId').clearValidators();
      this.complaintFormGroup.get('ClassificationSubHeadId').clearValidators();
    }
    else {
      this.removeCategories = false;
    }
    this.complaintFormGroup.get('ClassificationHeadId').updateValueAndValidity();
    this.complaintFormGroup.get('ClassificationSubHeadId').updateValueAndValidity();
    this.resetSelection();
    this.searchModel.HeadId = parseInt(type?.Value);
    this.complaintFormGroup.get("ClassificationId").setValue(this.searchModel.HeadId)
    this.loadCategoryData();
  }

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
      this.complaintFormGroup.attachmentFile = [...this.complaintFormGroup.attachmentFile, ...validFiles];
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

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.userDetails = this._userAuthService.authenticatedUser;
    this.searchModel = new ComplaintSearchModel();
    this.complaintFormGroup = new ComplaintFormModel();
    this.getComplaintClarificationData();
  }

  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  getComplaintClarificationData() {
    this._groupService.getAllComplaintsClarifications(this.searchModel).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this._typeList = response?.Data;
        this.openCategoryDropDown(this._typeList[0]);
      }
    });
  }

  onChangeCategory(event) {
    this.complaintFormGroup.get("ClassificationSubHeadId").setValue('');
    this.complaintFormGroup.get("Priority").setValue(null);
    this._subCategroyDropdownList = [];
    this.searchModel.HeadId = parseInt(event?.Value);
    this.loadSubCategoryData();
  }

  resetSelection() {
    this.complaintFormGroup.get("ClassificationHeadId").setValue('');
    this.complaintFormGroup.get("ClassificationSubHeadId").setValue('');
    this.complaintFormGroup.get("Priority").setValue(null);
    this._subCategroyDropdownList = [];
    this._categroyDropdownList = [];
  }

  loadCategoryData() {
    this._groupService.getAllComplaintsClarifications(this.searchModel).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this._categroyDropdownList = response?.Data;  // Set category data
        this._categroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService))
      }
    });
  }

  loadSubCategoryData() {
    this._groupService.getAllComplaintsClarifications(this.searchModel).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this._subCategroyDropdownList = response?.Data;  // Set subcategory data
        this._subCategroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService))
      }
    });
  }

  onSubmit() {
    this.submitted = true;
    this.isDisabled = true;

    if (this.complaintFormGroup.invalid) {
      this.isDisabled = false;
      return;
    }
    let formData = this.complaintFormGroup.getFormData();
    formData.append('UserId', this.userDetails?.Id.toString());
    this._uiLoader.start();
    this._groupService.createComplaint(formData).subscribe(response => {
      if (response.Status != HttpStatus.Success) {
        this._toastrService.error(response.Message, 'ALERT.SWAL.ERROR.USER');
        return;
      }
      this._toastrService.success(response.Message, 'Complaint');
      this.closeModel();
      this._uiLoader.stop();
    }, error => {
      this._uiLoader.stop();
      this.isDisabled = false;
      this._toastrService.error(error, 'ALERT.SWAL.ERROR.USER');
    });
  }

  closeModel() {
    this.modalService.hide();
    this.isDisabled = false;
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
    this.complaintFormGroup.attachmentFile.splice(index, 1);
  }

  uploadFiles() {
    if (this.complaintFormGroup.attachmentFile.length === 0) {
      this._toastrService.error('No files selected for upload', "select files");
      return;
    }

    const formData = new FormData();
    this.selectedFiles.forEach((file) => {
      formData.append('files', file, file.name);
    });

    console.log('Files ready for upload:', formData);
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
