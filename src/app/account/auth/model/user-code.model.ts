import { SelectListItem } from "src/app/core/models/select-list-item.model";
import { BaseModel } from "src/app/shared/models/base.model";

export class UserCodeModel extends BaseModel {
    AvailableUserRoles: Array<SelectListItem>;
    Code: string;
    EmailAddress: string;
    MobileNumber: number;
    Name: number;
    Password: string;
    UserRole: number;
    UserRoleId: string;
}


