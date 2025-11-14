import { BaseModel } from "src/app/shared/models/base.model";

export class ComplaintModel extends BaseModel {
    ClassificationId: number;
    ClassificationHeadId: number;
    ClassificationSubHeadId: number;
    Description: string;
    Priority: number;
    Attachment: string;
    ComplaintStatus: number;
    Name: string;
    Discription: string;
    AdminIds: number[];
    MemberIds: number[];
    SOPIds: number[];
    CreatedOnUtc: string;
    UpdatedOnUtc: string;
    AvailableAdmins: number[];
    AvailableMembers: number[];
    Active: boolean;
}

