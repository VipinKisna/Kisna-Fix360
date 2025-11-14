import { BaseModel } from "src/app/shared/models/base.model";

export class ComplaintValueModel extends BaseModel{
  ClassificationName: string;
  OpenCount: number;
  ClosedCount: number;
  ReopenCount: number;
  InprogressCount: number;
  TotalCount: number;
}
