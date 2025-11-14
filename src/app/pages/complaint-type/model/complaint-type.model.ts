import { BaseModel } from "src/app/core/models/base.model";
export class ComplaintTypeModel extends BaseModel {
  Name: string;
  ParentCategoryId: number;
  Active: boolean;
}
