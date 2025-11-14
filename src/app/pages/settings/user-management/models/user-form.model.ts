import { FormControl, FormGroup, Validators } from "@angular/forms";
import { UserModel } from "./user.model";
import { confirmPasswordValidator } from "./confirm-password.validator";

export class UserFormModel extends FormGroup {
  //#region Constructor

  constructor() {
    super(
      {
        id: new FormControl(""),
        Name: new FormControl("", [Validators.required]),
        Code: new FormControl("EMP-0001", [Validators.required]),
        AOMId: new FormControl(0,),
        AOMIds:new FormControl([],[Validators.required, Validators.min(0)]),
        OHId: new FormControl(0,),
        EmailAddress: new FormControl("", [
          Validators.required,
          Validators.email,
        ]),
        MobileNumber: new FormControl("", [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/),
        ]),
        DepartmentId: new FormControl([]),
        Password: new FormControl("", [Validators.required]),
        UserRoleId: new FormControl(
          [],
          [Validators.required, Validators.min(0)]
        ),
        StoreId: new FormControl([], [Validators.required, Validators.min(0)]),
        ConfirmPassword: new FormControl("", [Validators.required]),
        Active: new FormControl(false),
        IsHead: new FormControl(false),
      },
      {
        validators: confirmPasswordValidator("Password", "ConfirmPassword"),
      }
    );
  }

  //#endregion

  //#region Methods
  getFormData(): UserModel {
    let model = new UserModel();
    model.Id = this.get("id").value || 0;
    model.EmailAddress = this.get("EmailAddress").value;
    model.AOMId = parseInt(this.get("AOMId").value, 10) || 0;
    model.OHId = parseInt(this.get("OHId").value, 10) || null;
    model.Name = this.get("Name").value;
    model.MobileNumber = parseInt(this.get("MobileNumber").value);
    model.Code = this.get("Code").value;
    model.Password = this.get("ConfirmPassword").value;
    const userRoleId = this.get("UserRoleId").value;
    model.UserRoleIds = Array.isArray(userRoleId)
      ? userRoleId.map(Number)
      : [Number(userRoleId)];
      model.IsHead = this.get("IsHead")?.value;
    const storeId = this.get("StoreId").value;
    model.StoreIds = Array.isArray(storeId)
      ? storeId.map(Number)
      : [Number(storeId ?? [])];
    
    const aomIds = this.get("AOMIds").value;
    model.AOMIds = Array.isArray(aomIds) ? aomIds.map(Number) : [Number(aomIds ?? [])];

    const departmentId = this.get("DepartmentId").value;
    model.DepartmentIds =
      departmentId == 0 || departmentId == null || departmentId == undefined
        ? []
        : Array.isArray(departmentId)
        ? departmentId.map(Number)
        : [Number(departmentId)];

    model.Active = this.get("Active").value;
    return model;
  }

  setControlValues(model: UserModel) {
    this.get("id").setValue(model.Id || "");
    this.get("Name").setValue(model.Name || "");
    this.get("AOMId").setValue(model.AOMId.toString() || 0);
    this.get("OHId").setValue(model.OHId?.toString() || 0);
    this.get("EmailAddress").setValue(model.EmailAddress || "");
    this.get("MobileNumber").setValue(model.MobileNumber || "");
    this.get("Code").setValue(model.Code || "");
    this.get("Password").setValue(model.Password || "");
    this.get("ConfirmPassword").setValue(model.Password || "");
    this.get("IsHead").setValue(model.IsHead || false);

    // Safely set UserRoleId
    const userRoleIds = model.UserRoleIds
      ? model.UserRoleIds.map((ob) => ob.toString())
      : [];
    this.get("UserRoleId").setValue(userRoleIds[0]);

    // Safely set StoreId
    if (model.StoreIds && model.StoreIds.length === 1) {
      // Single store
      this.get("StoreId").setValue(model.StoreIds[0].toString());
    } else {
      // Multiple stores
      const storeIds = model.StoreIds
        ? model.StoreIds.map((res) => res.toString())
        : [];
      this.get("StoreId").setValue(storeIds);
    }
    // Safely set AOMID
    if (model.AOMIds ) {
      // Single aom
      this.get("AOMIds").setValue(model.AOMIds);
    } else {
      // Multiple aom
      const aOMIds = model.AOMIds
        ? model.AOMIds.map((res) => res)
        : [];
      this.get("AOMIds").setValue(aOMIds);
    }

    //  set DepartmentId
    const departmentIds = model.DepartmentIds
      ? model.DepartmentIds.map((dep) => dep.toString())
      : [];
    this.get("DepartmentId").setValue(departmentIds);

    this.get("Active").setValue(model.Active || false);
  }

  
  //#endregion
}
