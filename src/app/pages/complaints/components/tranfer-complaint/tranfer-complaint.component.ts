import { Component, Inject, OnInit } from "@angular/core";
import { BsModalService } from "ngx-bootstrap/modal";
import { COMPLAINT_SERVICE, ComplaintInterface } from "../../services/complaints.interface";
import { HttpStatus } from "src/app/core/models/http-status";
import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from "src/app/core/services/user-auth.interface";
import { ToastrAlertService } from "src/app/shared/ui/services/toastr-alert.service";
import { User } from "src/app/core/models/user.model";
import { NgxUiLoaderService } from "ngx-ui-loader";
import { Validators } from "@angular/forms";
import { TransferFormModel } from "../../model/transfer-form.model";
import { TransferList } from "../../model/transfer-response.model";
import { ComplaintSearchModel } from "../../model/complaint-search-model";

@Component({
    selector: "app-transfer-complaint",
    templateUrl: "./tranfer-complaint.component.html",
})
export class TranferComplaintComponent implements OnInit {

    //#region Fields

    complaintId: number;
    complaintDetails: TransferList;
    submitted: boolean;
    adminReply: boolean;
    selectedValue: any = null;
    selectedType: any = null;
    selectedSubValue: any = null;
    _typeList: Array<SelectListItem> = [];
    _subCategroyDropdownList: Array<SelectListItem> = [];
    _categroyDropdownList: Array<SelectListItem> = [];
    searchModel: ComplaintSearchModel = new ComplaintSearchModel();
    complaintUpdateFormGroup: TransferFormModel;
    showScannerFields: boolean;
    removeCategories: boolean;
    userDetails: User;
    _priorityList = [
        { Value: '10', Text: 'High' },
        { Value: '20', Text: 'Medium' },
        { Value: '30', Text: 'Low' },
    ]
    _status = [
        { Value: '10', Text: 'Open' },
        { Value: '20', Text: 'Closed' },
    ]
    _rating = [
        { Value: '0', Text: 'Select' },
        { Value: 1, Text: '1' },
        { Value: 2, Text: '2' },
        { Value: 3, Text: '3' },
        { Value: 4, Text: '4' },
        { Value: 5, Text: '5' },
    ];
    isStore: any;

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
        return this.complaintUpdateFormGroup.controls;
    };

    get fileUrl(): string {
        let result = '';
        if (this.complaintDetails) {
            result = this.complaintDetails.AttachmentUrl;
        }
        return result;
    };

    //#endregion

    //#region Utilities

    private hasPermision(systemName: string) {
        return this._userAuthService.hasPermission(systemName);
    }

    private loadSubCategoryData() {
        this._groupService.getAllComplaintsClarifications(this.searchModel).subscribe(response => {
            if (response.Status === HttpStatus.Success) {
                this._subCategroyDropdownList = response?.Data;
                this._subCategroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService))
            }
        });
    }

    resetSelection() {
        this.complaintUpdateFormGroup.get("ClassificationHeadId").setValue('');
        this.complaintUpdateFormGroup.get("ClassificationSubHeadId").setValue('');
        this.complaintUpdateFormGroup.get('TransperRemark').setValue('');
        this._subCategroyDropdownList = [];
        this._categroyDropdownList = [];
    }

    //#endregion

    //#region Methods

    ngOnInit(): void {
        this.complaintUpdateFormGroup = new TransferFormModel();
        this.userDetails = this._userAuthService.authenticatedUser;
        this.getComplaintDetails();
    }

    getComplaintDetails() {
        this._groupService.getComplaintDetailsById(this.complaintId).subscribe(response => {
            if (response.Status === HttpStatus.Success) {
                this.complaintDetails = response?.Data;
                this.isStore = response?.Data?.IsStore;
                this._typeList = response?.Data?.AvilableClassificationList;
                this._categroyDropdownList = response?.Data?.AvilableClassificationHeadList;
                this._categroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService));
                this._subCategroyDropdownList = response?.Data?.AvilableClassificationSubHeadList;
                this._subCategroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService));
                this.complaintUpdateFormGroup.setControlValues(this.complaintDetails);
                this.checkStatus(this.complaintDetails.Status.toString());
                const defaultType = this._typeList.find(type => type?.Value === this.complaintDetails?.ClassificationId.toString());
                this.openCategoryDropDown(defaultType);
                this.selectedType = defaultType ? defaultType.Value : null;
            }
        });
    }

    openCategoryDropDown(type: SelectListItem) {
        this.submitted = false;
        this.selectedType = type.Value;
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
        this.loadCategoryData(type);
    }

    loadCategoryData(type: SelectListItem) {
        this._groupService.getAllComplaintsClarifications(this.searchModel).subscribe(response => {
            if (response.Status === HttpStatus.Success) {
                this._categroyDropdownList = response?.Data;
                this._categroyDropdownList.unshift(SelectListItem.getDefaultSelectItem(this._userAuthService))
                const defaultType = this._typeList.find(type => type?.Value === this.complaintDetails?.ClassificationId.toString());
                if (this.complaintDetails && (defaultType.Value == type.Value)) {
                    this.complaintUpdateFormGroup.get('ClassificationHeadId').setValue(this.complaintDetails?.ClassificationHeadId.toString());
                    this.searchModel.HeadId = this.complaintDetails?.ClassificationHeadId;
                    this.loadSubCategoryData();
                    this.complaintUpdateFormGroup.get('ClassificationSubHeadId').setValue(this.complaintDetails?.ClassificationSubHeadId.toString());
                    this.complaintUpdateFormGroup.get('TransperRemark').setValue(this.complaintDetails?.TransperRemark);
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

    onFileSelected(event: any) {
        let file: File = event.target.files[0];
        if (!(file)) {
            return;
        }
        this.complaintUpdateFormGroup.attachmentFile = file;
    }

    onSubmit() {
        this.submitted = true;
        this.complaintUpdateFormGroup.get('ClassificationId').setValue(this.selectedType);
        if (this.complaintUpdateFormGroup.invalid) {
            return;
        }
        let formData = this.complaintUpdateFormGroup.getFormData();
        formData.append('UserId', this.userDetails?.Id.toString());
        this._uiLoader.start();
        this._groupService.transferComplaint(formData).subscribe(response => {
            if (response.Status != HttpStatus.Success) {
                this._uiLoader.stop();
                this._toastrService.error(response.Message, 'Transfer complaint');
                return;
            }
            this._toastrService.success(response.Message, 'Transfer complaint');
            this.closeModel();
            this._uiLoader.stop();
        }, error => {
            this._uiLoader.stop();
            this._toastrService.error(error, 'Transfer complaint');
        });
    }

    closeModel() {
        this.modalService.hide();
    }

    checkStatus(val: any) {
        if (val.Value == "20" || val == "20") {
            this.adminReply = true;
            this.complaintUpdateFormGroup.get('AdminDescription').setValidators([Validators.required]);
        }
        else {
            this.adminReply = false;
            this.complaintUpdateFormGroup.get('AdminDescription').clearValidators();
            this.complaintUpdateFormGroup.get('Feedback').setValue(this.complaintDetails.Feedback);
            this.complaintUpdateFormGroup.get('FeedbackRank').setValue(this.complaintDetails.FeedbackRank);
            this.complaintUpdateFormGroup.get('AdminDescription').setValue(this.complaintDetails.AdminDescription);
        }
        this.complaintUpdateFormGroup.get('AdminDescription').updateValueAndValidity();
    }

    //#endregion
}
