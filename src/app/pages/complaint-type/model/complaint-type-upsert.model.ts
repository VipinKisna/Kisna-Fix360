import { BaseModel } from "src/app/shared/models/base.model";
export class ComplaintTypeUpsertModel extends BaseModel {
  Name: string;
  ParentCategoryId: number;
  Active: boolean;
}