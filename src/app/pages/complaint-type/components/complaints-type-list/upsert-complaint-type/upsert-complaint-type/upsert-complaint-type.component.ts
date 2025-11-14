import { Component, Inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { HttpStatus } from 'src/app/core/models/http-status';
import { SelectListItem } from 'src/app/core/models/select-list-item.model';
import { LoaderService } from 'src/app/core/services/loader.service';
import { ComplaintTypeFormModel } from 'src/app/pages/complaint-type/model/complaint-type-form.model';
import { COMPLAINT_TYPE_SERVICE, ComplaintTypeInterface } from 'src/app/pages/complaint-type/services/complaint-type.interface';

@Component({
  selector: 'app-upsert-complaint-type',
  templateUrl: './upsert-complaint-type.component.html',
  styleUrls: ['./upsert-complaint-type.component.scss']
})
export class UpsertComplaintTypeComponent implements OnInit {

  //#region Fields

  complaintTypeFormModel: ComplaintTypeFormModel;
  submitted: boolean;
  _complaintTypesList: Array<SelectListItem> = new Array<SelectListItem>();
  id: number;

  //#endregion

  //#region Properties

  get f() {
    return this.complaintTypeFormModel.controls;
  }

  //#endregion

  //#region Utilities

  getAdminSelectList() {
    this._complaintTypeService.getParentTypeList().subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this._complaintTypesList = response.Data;
          if (this.id) {
            this.getTypeDetailsById(this.id);
          }
        } else {
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }
  //#endregion

  //#region Constructor

  constructor(private route: Router,
    private _router: ActivatedRoute,
    private _loaderService: LoaderService,
    private _uiLoader: NgxUiLoaderService,
    private toaster: ToastrService,
    @Inject(COMPLAINT_TYPE_SERVICE,) private _complaintTypeService: ComplaintTypeInterface) { }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.complaintTypeFormModel = new ComplaintTypeFormModel();
    this._router.queryParams.subscribe((params) => {
      const id = +params['compaintId'];
      if (id) {
        this.id = id;
      }
    });
    this.getAdminSelectList();
  }

  navigateToList() {
    this.route.navigate(['/complaint-type']);
  }

  getTypeDetailsById(id: number) {
    this._loaderService.isLoading.next(true);
    this._complaintTypeService.getTypeDataById(id).subscribe((response) => {
      if (response.Status === HttpStatus.Success) {
        this.complaintTypeFormModel.setFormData(response?.Data);
      }
      this._loaderService.isLoading.next(false);
    });
  }

  saveData() {
    if (!this.id) {
      this.saveType();
    }
    else {
      this.updateType();
    }
  }

  saveType() {
    this.submitted = true;
    if (this.complaintTypeFormModel.invalid) {
      this.toaster.error("form is invalid");
      return;
    }
    let model = this.complaintTypeFormModel.getFormData();
    this._uiLoader.start();
    this._complaintTypeService.createCompaintType(model).subscribe(
      (response) => {
        if (response.Status == HttpStatus.Success) {
          this._uiLoader.stop();
          this.submitted = false;
          this.toaster.success(response.Message, "success");
          this.navigateToList();
        } else {
          this._uiLoader.stop();
          this.submitted = false;
          this.toaster.error(response.Message, "Failed");
        }
      },
      (error) => {
        this.submitted = false;
        this.toaster.error(error.Message, "Failed");
        this._uiLoader.stop();
      }
    );
  }

  updateType() {
    this.submitted = true;
    if (this.complaintTypeFormModel.invalid) {
      this.toaster.error("form is invalid");
      return;
    }
    let model = this.complaintTypeFormModel.getFormData();
    this._uiLoader.start();
    this._complaintTypeService.updateCompaintType(model).subscribe(
      (response) => {
        if (response.Status == HttpStatus.Success) {
          this.toaster.success(response.Message, "success");
          this.submitted = false;
          this.navigateToList();
          this._uiLoader.stop();
        } else {
          this.submitted = false;
          this.toaster.error(response.Message, "Failed");
          this._uiLoader.stop();
        }
      },
      (error) => {
        this.submitted = false;
        this.toaster.error(error, "Failed");
        this._uiLoader.stop();
      }
    );
  }

  //#endregion

}
