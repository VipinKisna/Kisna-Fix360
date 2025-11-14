import { BaseModel } from "src/app/shared/models/base.model";
import { DiscussionPointModel } from "./discussion.model";

export class MomModel extends BaseModel {
  supervisorId: number;
  AOMId: number;
  storeId: number;
  meetingDate: string;
  DiscussionPoints: Array<DiscussionPointModel> = new Array<DiscussionPointModel>();
  fprId: number = 0;
  frnOwner: string;
  workStatusId?: number;
  attendees?: string;
  remarks?: string;
  AOMName?: string;
  storeName?: string;
  SupervisorName: string
  CreatedBy: string;
  CreatedById: number;
}
