import { BaseModel } from "src/app/core/models/base.model";
export class UserModel extends BaseModel {
  Name: string;
  Code: string;
  Password: string;
  EmailAddress: string;
  MobileNumber: number;
  UserRoleIds: number[];
  UserRoleName: string;
  OHId: number;
  AOMId: number;
  AOMIds: any[];
  StoreName: string;
  DepartmentIds: number[];
  DepartmentName: string;
  IsStore: boolean;
  Active: boolean;
  StoreIds: any[];
  IsEmployee: boolean;
  userRoleSystemName: string;
  IsHead:boolean;
  StoreNames:[];
}
