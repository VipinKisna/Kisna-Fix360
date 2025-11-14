import { DataTableSearchModel } from "src/app/core/models/data-table-search.model";

export class AllComplaintSearchModel extends DataTableSearchModel {
    SearchNumber: string;
    SearchComplaintStatus: number;
    SearchComplaintPriority: number;
    SearchClassificationId: number;
    SearchZoneName: string = '';
    SearchAOMId: number = 0;
    DepartmentIds: number;
    SearchStoreId: number;
    FromDate: string = '';
    ToDate: string = '';
    currentPage: number = 1;
}
