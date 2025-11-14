import { BaseModel } from "src/app/core/models/base.model";
export class UserRoleModel extends BaseModel {
  Name: string;
  SystemName: string;
  Active: boolean;
}
