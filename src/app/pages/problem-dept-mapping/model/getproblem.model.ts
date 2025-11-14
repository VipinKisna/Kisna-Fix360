import { BaseModel } from "src/app/shared/models/base.model";

export class GetProblemResponse extends BaseModel{
    CategoryId: number;
    Category: string;
    Departments: number[];
}