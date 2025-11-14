export class ComplaintActivityModel {
    ComplaintId: number;
    ComplainNumber: string;
    UserId: number;
    UserName: string;
    Message: string;
    reopenCount: number | null;
    Date: string;
    ComplaintActivityStatus: string;
}