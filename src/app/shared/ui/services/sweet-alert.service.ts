import Swal, { SweetAlertResult } from 'sweetalert2';
import { Injectable, NgZone } from "@angular/core";

@Injectable({ providedIn: "root" })
export class SweetAlertService {
  //#region Fields

  private swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger ms-2",
    },
    buttonsStyling: false,
  });

  //#endregion

  //#region Constructor
  constructor(private ngZone: NgZone) { }

  //#endregion

  //#region Methods

  errorNotificationAlert(
    title?: string,
    text?: string
  ): Promise<SweetAlertResult<Awaited<any>>> {
    return this.swalWithBootstrapButtons.fire({
      title: 'CANCELLED',
      text: "ERROR_WHILE_DELETING_DATA",
      icon: "error",
    });
  }

  deleteConfirmationAlert(): Promise<SweetAlertResult<Awaited<any>>> {
    return new Promise((resolve) => {
      this.ngZone.runOutsideAngular(() => {
        this.swalWithBootstrapButtons.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          confirmButtonText: "Yes, Delete It!",
          cancelButtonText: "No, cancel!",
          showCancelButton: true,
          backdrop: false  // You can still disable the backdrop here
        }).then(result => {
          this.ngZone.run(() => resolve(result));
        });
      });
    });
  }
  deleteMOMConfirmationAlert(): Promise<SweetAlertResult<Awaited<any>>> {
    return new Promise((resolve) => {
      this.ngZone.runOutsideAngular(() => {
        this.swalWithBootstrapButtons.fire({
          title: "Are you sure?",
          text: "Do you want to delete this MOM? This action cannot be undone!",
          icon: "warning",
          confirmButtonText: "Yes, Delete It!",
          cancelButtonText: "No, cancel!",
          showCancelButton: true,
          backdrop: false  // You can still disable the backdrop here
        }).then(result => {
          this.ngZone.run(() => resolve(result));
        });
      });
    });
  }

  reopenConfirmationAlert(): Promise<SweetAlertResult<Awaited<any>>> {
    return new Promise((resolve) => {
      this.ngZone.runOutsideAngular(() => {
        this.swalWithBootstrapButtons.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          confirmButtonText: "Yes, Reopen It!",
          cancelButtonText: "No, cancel!",
          showCancelButton: true,
          backdrop: false  // You can still disable the backdrop here
        }).then(result => {
          this.ngZone.run(() => resolve(result));
        });
      });
    });
  }

  deleteConfirmationFailedAlert(
    title?: string,
    text?: string
  ): Promise<SweetAlertResult<Awaited<any>>> {
    return this.swalWithBootstrapButtons.fire({
      title: title,
      text: text,
      icon: "error",
      backdrop: false
    });
  }

  deleteConfirmationSuccessAlert(
  ): Promise<SweetAlertResult<Awaited<any>>> {
    return this.swalWithBootstrapButtons.fire({
      title: "Deleted",
      text: "Your data has been deleted",
      icon: "success",
    });
  };

  successConfirmationSuccessAlert() {
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Your work has been saved",
      showConfirmButton: false,
      timer: 1500
    });
  };


  //#endregion
}
