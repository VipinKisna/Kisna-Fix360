
import { BaseModel } from "./base.model";

export class User extends BaseModel {
  Code: string;
  CompanyId: number;
  GenderId: number;
  Name: string;
  Password: string;
  Profile: string;
  EmailAddress: string;
  MobileNumber: string;
  Token: string;
  MFAStatusId: number;
  LanguageId: number;
  MFAToken: string;
  CodeUrl: string;
  Key: string;
  PasswordSet: boolean;
  IsSuperAdmin: boolean;
  UserPermissions: Array<string>;
  SessionTime: number;
  UserRoleId: number;
  RelationIds: Array<number>;
  LoginStatusId: number;
  LoginTime: string;
  isFromSummary: boolean;
  IdleTime: number;
}
