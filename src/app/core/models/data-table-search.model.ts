import { BaseModel } from "./base.model";
export class DataTableSearchModel extends BaseModel {
  page: number = 1;
  pageSize: number = 10;
  Search: string = "";
  SearchStoreId: number = null;
  SearchEventName: string = "";
  SearchEventId: number;
}


