import { InjectionToken } from "@angular/core";
import { User } from "../models/user.model";
import { UserAuthModel } from "../models/user-auth.model";
import { Observable } from "rxjs";
import { BaseResponseModel } from "../models/base-response.model";
export const USER_AUTHENTICATION_SERVICE = new InjectionToken("user authentication service");

export interface UserAuthInterface {

  //#region Fields
  get currentUser(): User;

  get authenticatedUser(): User;

  //#endregion

  //#region Methods
  /**
     * User login
     * @param model User authentication model
     */
  login(model: UserAuthModel): Observable<BaseResponseModel<User>>;


  /**
 * Set the authenticated user details
 * @param user User
 */
  setAuthenticatedUser(user: User): void;


  /**
   * Check whether user has this permission or not
   * @param permissionName Permission name
   */
  hasPermission(permissionName: string): boolean;
  //#endregion


}
