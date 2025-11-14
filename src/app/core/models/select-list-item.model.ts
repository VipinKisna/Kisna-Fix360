import { UserAuthInterface } from "../services/user-auth.interface";
import { BaseModel } from "./base.model";

export class SelectListItem extends BaseModel {

    //#region Fields

    name: string;
    code: string;
    other: string;
    Text: string;
    Value: string;
    Selected: boolean;
    SystemName: string;
    BackOfficeStoreId: number;

    //#endregion

    //#region Constructor

    constructor(id: number = 0, name: string = '', code: string = '', other: string = '') {
        super();
        this.Id = id;
        this.name = name;
        this.code = code;
        this.other = other;
    }

    //#endregion

    //#region Methods

    static getDefaultSelectItem(userAuthService: UserAuthInterface): SelectListItem {
        const defaultLanguageText = { Text: "SelectAll", Value: "0" };
        let itemObject = new SelectListItem();
        itemObject.Text = defaultLanguageText.Text;
        itemObject.Value = defaultLanguageText.Value;
        return itemObject;
    }
    //#endregion

}
