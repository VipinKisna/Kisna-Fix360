import { Component, ElementRef, HostListener, Inject, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { COMPLAINT_SERVICE, ComplaintInterface } from "../../services/complaints.interface";
import { HttpStatus } from "src/app/core/models/http-status";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { ComplaintList } from "../../model/complaint-response-model";
import { User } from "src/app/core/models/user.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { FormBuilder, FormGroup } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { ComplaintDiscussionModel } from "../../model/complaint-discussion-model";

@Component({
  selector: "app-view-complaint",
  templateUrl: "./view-complaint.component.html",
  styleUrls: ["./view-complaint.component.scss"],
})
export class ViewComplaintComponent implements OnInit {

  //#region Fields

  _modelSubscription: Subscription;
  modalRef?: BsModalRef;
  complaintDetails: ComplaintList;
  userId: number;
  isInvalidForm: boolean = true;
  userDetails: User;
  id: number;
  isStore: any;
  feedbackList: Array<ComplaintDiscussionModel> = new Array<ComplaintDiscussionModel>();
  // drag-drop
  selectedFiles: File[] = [];
  isDragging = false;
  isHovering = false;
  maxFileSizeMB = 2;
  allowedFileTypes: string[] = ['application/pdf', 'image/png', 'image/jpeg'];  // Allowed file types
  fileValidationError: string | null = null;
  @ViewChild('fileInput', { static: true }) fileInput!: ElementRef<HTMLInputElement>;

  //ckeditor
  ChatMessageForm: FormGroup;
  name = 'Angular';
  editor = ClassicEditor;
  data: any;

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
  ckDescription: any;
  DiscussionAttachmentFile: File[] = [];
  editorInstance: any;
  errorString: string;

  //#endregion

  //#region Constructor
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private _uiLoader: NgxUiLoaderService,
    private _toastrService: ToastrAlertService,
    @Inject(COMPLAINT_SERVICE) private _groupService: ComplaintInterface,
    private modalService: BsModalService,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface,
    private _route: Router
  ) { }

  //#endregion

  //#region Properties
  hasPermision(systemName: string) {
    return this._userAuthService.hasPermission(systemName);
  }

  get fileUrl(): string {
    let result = '';
    if (this.complaintDetails) {
      result = this.complaintDetails.AttachmentUrl;
    }
    return result;
  };

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.userDetails = this._userAuthService.authenticatedUser;
    this.route.queryParams.subscribe(params => {
      this.id = +params['compaintId'];
      if (!this.id) return;
      this.getComplaintDetails(this.id);
    });
    this.ChatMessageForm = this.fb.group({
      message: [""],
      attachment: [""]
    })
  }

  getComplaintDetails(id: number) {
    this._groupService.getComplaintDetailsById(id).subscribe(response => {
      if (response.Status === HttpStatus.Success) {
        this.complaintDetails = response?.Data;
        this.feedbackList = response?.Data?.ComplaintDiscussion;
        this.userId = response?.Data?.UserId;
        this.isStore = response?.Data?.IsStore;
      }
    });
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
          return 'fas fa-file-pdf';
        case 'jpg':
        case 'jpeg':
        case 'png':
          return 'fas fa-file-image';
        case 'doc':
        case 'docx':
          return 'fas fa-file-word';
        case 'xls':
        case 'xlsx':
          return 'fas fa-file-excel';
        default:
          return 'fas fa-file';
      }
    }
    return 'fas fa-file';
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
    this._route.navigate(['/complaints']);
  }

  onPopUp(ChatPopUp: TemplateRef<any>) {
    this.modalRef = this.modalService.show(ChatPopUp, {
      backdrop: 'static',
      keyboard: false,
      class: 'modal-dialog-centered'
    });
  }

  closeModel() {
    this.modalRef.hide();
  }
  onFileSelected(event: any) {
    const files: FileList = event.target.files;

    this.validateAndHandleFiles(files);
    if (this.fileInput?.nativeElement)
      this.fileInput.nativeElement.value = '';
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
      this.DiscussionAttachmentFile = [...this.DiscussionAttachmentFile, ...validFiles];
    }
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

  private isFileAlreadySelected(file: File): boolean {
    return this.DiscussionAttachmentFile.some(
      (f) =>
        f.name === file.name &&
        f.size === file.size &&
        f.lastModified === file.lastModified
    );
  }
  removeFile(index: number) {
    this.DiscussionAttachmentFile.splice(index, 1);
  }

  formatSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  getFileIcon1(file: File): string {
    return file.type.startsWith('image/') ? 'fa-file-image' : 'fa-file';
  }
  triggerFileInput() {
    console.log('hi');
    const inputEl = document.querySelector('#myFileInput') as HTMLInputElement;
    inputEl?.click();

  }

  onEditorReady(editor: any) {
    this.editorInstance = editor;
  }
  onEditorChange() {
    const plainText = this.editorInstance.getData().replace(/<[^>]*>/g, '').trim();
    console.log(plainText);

    if (plainText.length >= 15) {
      this.isInvalidForm = false;
    } else {
      this.isInvalidForm = true;
      this.errorString = "minmum length should be 15 characters";
    }
  }
  onMessageSent() {

    let formData = new FormData()
    formData.append('UserId', this.userDetails?.Id.toString());
    formData.append('ComplaintId', this.id?.toString());
    formData.append('Description', this.editorInstance.getData());

    this.DiscussionAttachmentFile.forEach((file) => {
      formData.append('ComplaintDiscussionAttachment', file, file.name);
    })

    this._uiLoader.start();
    if (!this.isInvalidForm) {
      this._groupService.postComplaintDiscussion(formData).subscribe(response => {
        if (response.Status != HttpStatus.Success) {
          this._toastrService.error(response.Message, 'error');
          return;
        }
        this._toastrService.success(response.Message, 'success');

        this.getComplaintDetails(this.id);
        this.DiscussionAttachmentFile = [];
        this.modalService.hide();
        this._uiLoader.stop();
      }, error => {
        this._uiLoader.stop();
        this._toastrService.error(error, 'error');
      });
    } else {
      this.errorString = "minmum length should be 15 characters";
      this._uiLoader.stop();
    }
    return;

  }

  //#endregion
}
