import { BaseModel } from "src/app/shared/models/base.model";

export class UserRolePermissionModel extends BaseModel {
  Name: string;
  SystemName: string;
  Category: string;
  Active: boolean;
}
