import { BaseModel } from "src/app/shared/models/base.model";

export class ProblemDeptModel extends BaseModel{
    problemid:number;
    departmentid:number[];
    userIdOne:number[];
    userIdTwo:number[];
    userIdThree:number;
    userTimeOne:number;
    userTimeTwo:number;
    userTimeThree:number;
}
export class ProblemDeptResponseModel extends BaseModel{
    Category:string;
    CategoryId:number;
    DepartmentIdList:number[];
    EsclationUser1:number[];
    EsclationUser2:number[];
    EsclationUser3:number;
    TimeInHoursLevel1:number;
    TimeInHoursLevel2:number;
    TimeInHoursLevel3:number;
}
export class UpdateFormDataModel extends BaseModel{
    CategoryId: number[];
    problemid: string;
    departmentid:number[];

}
