export class ComplaintSummaryModel {
    IsEmployee: boolean;
    IsStore: boolean;
    TotalUsers: number;
    TotalClosedComplaints: number;
    TotalReopenComplaints: number;
    TotalOpenComplaints: number;
    TotalInProgressComplaints: number;
    ComplaintTypes: string[];
    ComplaintVolumns: [];
}