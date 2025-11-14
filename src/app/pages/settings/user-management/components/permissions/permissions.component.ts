import { ToastrService } from "ngx-toastr";
import { Component, Inject, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { HttpStatus } from "src/app/core/models/http-status";
import { UserRolePermissionModel } from "../../models/user-role-permission.model";
import { UserRolePermissionUpdateModel } from "../../models/user-role-permission-update.model";
import { PermissionsInterface, USER_ROLE_PERMISSION_SERVICE } from "../../services/permissions.interface";

@Component({
  selector: "app-permissions",
  templateUrl: "./permissions.component.html",
  styleUrls: ["./permissions.component.scss"],
})
export class PermissionsComponent implements OnInit {

  //#region Fields

  id: number;
  breadCrumbItems: any;
  userRolePermissionModel: UserRolePermissionModel;
  categoryMap: Map<string, UserRolePermissionModel[]>;
  updateRolePermissionModel: UserRolePermissionUpdateModel;
  groupedPermissions: { [key: string]: UserRolePermissionModel[] } = {};

  //#endregion

  //#region Constructor

  constructor(private activatedRoute: ActivatedRoute,
    @Inject(USER_ROLE_PERMISSION_SERVICE)
    private userRolePermissionService: PermissionsInterface,
    private toastrService: ToastrService) {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.id = parseInt(params.get("id"), 10);
    });
  }

  //#endregion

  //#region Utilities

  getUserRolePermission() {
    this.userRolePermissionService.getUserRolePermissions(this.id).subscribe(
      (response) => {
        if (response.Status === HttpStatus.Success) {
          this.userRolePermissionModel = response.Data;

          this.categoryMap = new Map<string, UserRolePermissionModel[]>();

          response.Data.forEach((permission) => {
            const category = permission.Category || "Uncategorized";
            if (!this.categoryMap.has(category)) {
              this.categoryMap.set(category, []);
            }
            this.categoryMap.get(category)!.push(permission);
          });

          this.groupedPermissions = Array.from(
            this.categoryMap.entries()
          ).reduce((acc, [key, value]) => {
            acc[key] = value;
            return acc;
          }, {} as { [key: string]: UserRolePermissionModel[] });
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }

  //#endregion

  //#region Methods

  ngOnInit(): void {
    this.userRolePermissionModel = new UserRolePermissionModel();
    this.updateRolePermissionModel = new UserRolePermissionUpdateModel();
    this.getUserRolePermission();
  }

  onCheckboxChange(event: any, permission: UserRolePermissionModel) {
    permission.Active = event.target.checked;
  }

  updatePermission() {
    this.updateRolePermissionModel.PermissionIds = [];
    this.updateRolePermissionModel.UserRoleId = this.id;

    for (const category of Object.values(this.groupedPermissions)) {
      for (const permission of category) {
        if (permission.Active) {
          this.updateRolePermissionModel.PermissionIds.push(permission.Id);
        }
      }
    }
    this.userRolePermissionService
      .updateUserRolePermissions(this.updateRolePermissionModel)
      .subscribe(
        (response) => {

          if (response.Status === HttpStatus.Success) {
            this.toastrService.success(response.Message, "success");
          } else {
            this.toastrService.error(response.Message, "failed");
          }
        },
        (error) => {
          this.toastrService.error(error, "failed");
        }
      );
  }

  toggleAll(event: Event, categoryKey: string): void {
    let isChecked = (event.target as HTMLInputElement).checked;
    let category: any = this.groupedPermissions[categoryKey]
    if (category) {
      category.forEach(permission => {
        permission.Active = isChecked;

        this.onCheckboxChange({ target: { checked: isChecked } }, permission);
      });
    }
  }

  //#endregion
}
