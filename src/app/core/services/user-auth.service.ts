import { Inject, Injectable } from "@angular/core";
import { UserAuthInterface } from "./user-auth.interface";
import { User } from "../models/user.model";
import { UserAuthModel } from "../models/user-auth.model";
import { Observable } from "rxjs";
import { BaseResponseModel } from "../models/base-response.model";
import { API } from "../constants/api.const";
import { HTTP_SERVICE, HttpInterface } from "src/app/shared/common/http.interface";

@Injectable({
    providedIn: 'root'
})
export class UserAuthService implements UserAuthInterface {

    //#region Constants
    private AUTH_USER_KEY_NAME = "kisna.auth.usp";
    //#endregion

    //#region Fields
    private _currentUser: User;
    private _currentAuthUser: User;
    //#endregion

    //#region Constructor

    constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) { }

    //#endregion

    //#region Properties
    get currentUser(): User {
        return this._currentUser;
    }

    get authenticatedUser(): User {
        if (this._currentAuthUser) {
            return this._currentAuthUser;
        }

        let data = localStorage.getItem(this.AUTH_USER_KEY_NAME);
        if (!data) {
            return;
        }
        this._currentAuthUser = this._currentAuthUser ?? new User();
        Object.assign(this._currentAuthUser, JSON.parse(data));

        return this._currentAuthUser;
    };

    //#endregion

    //#region Methods
    login(model: UserAuthModel): Observable<BaseResponseModel<User>> {
        return this._httpService.post<BaseResponseModel<User>>(API.USER_SIGN_IN, model);
    };

    setAuthenticatedUser(user: User): void {
        if (!user) {
            throw 'User authentication is null';
        }
        this._currentAuthUser = user;
        localStorage.setItem(this.AUTH_USER_KEY_NAME, JSON.stringify(this._currentAuthUser));
    };
    hasPermission(permissionName: string): boolean {
        let data = localStorage.getItem(this.AUTH_USER_KEY_NAME);
        if (!data) {
            return;
        }
        this._currentAuthUser = this._currentAuthUser ?? new User();
        Object.assign(this._currentAuthUser, JSON.parse(data));
        // Check if _currentAuthUser is null or undefined
        if (!this._currentAuthUser || !this._currentAuthUser.UserPermissions) {
            return false;
        }

        // Check if the permissionName exists in PermissionRecodList
        return this._currentAuthUser.UserPermissions.some(item => item === permissionName);
    }
    //#endregion

}
