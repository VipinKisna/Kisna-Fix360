import { BaseModel } from "src/app/shared/models/base.model";

export class TransferList extends BaseModel {
  Number: string;
  UserName: string;
  RaisedDate: string;
  Classification: string;
  ClassificationId: number;
  ClassificationHeadId: number;
  ClassificationSubHeadId: number;
  TransperRemark: string;
  AttachmentUrl: string;
  Priority: number;
  PriorityName: string;
  Status: number;
  StatusName: string;
  Attachment: any;
  IsEmployee: boolean;
  IsStore: boolean;
  Feedback: string;
  FeedbackRank: number;
  Bag: string;
  IGI: string;
  bill: string;
  IsProgress: boolean;
  ClassificationName: string;
  ClassificationHeadName: string;
  ClassificationSubHeadName: string;
  AdminDescription: string;
}
