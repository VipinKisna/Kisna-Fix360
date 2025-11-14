export interface ComplaintAnalysis {
    Id:number;
    ClassificationName: string;
    ComplaintCounts:number[];
}

export interface DashboardResponseModel {
    IsEmployee:boolean;
    IsStore:boolean;
    TotalUsers: number;
    TotalClosedComplaints: number;
    TotalReopenComplaints: number;
    TotalOpenComplaints: number;
    TotalInProgressComplaints:number;
    ComplaintTypes: string[];
    ComplaintAnalysis: ComplaintAnalysis[];
    ComplaintVolumns:[];
}

export interface CountResponseModel {
    Status:number;
    Total:number;
}


