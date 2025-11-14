import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from 'src/app/core/models/auth.models';
import { AuthenticationInterface } from './auth.interface';
import { HTTP_SERVICE, HttpInterface } from 'src/app/shared/common/http.interface';
import { Router } from '@angular/router';
import { HttpStatus } from 'src/app/core/models/http-status';
import { BaseResponseModel } from 'src/app/core/models/base-response.model';
import { UserAuthInterface, USER_AUTHENTICATION_SERVICE } from 'src/app/core/services/user-auth.interface';
import { Api } from '../constants/api.const';

@Injectable({ providedIn: 'root' })

export class AuthenticationService implements AuthenticationInterface {
  private currentUserSubject: BehaviorSubject<User>;
  public currentUser: Observable<User>;
  private AUTH_USER_KEY_NAME = "kisna.auth.usp";

  constructor(@Inject(HTTP_SERVICE) private httpService: HttpInterface, private router: Router,
    @Inject(USER_AUTHENTICATION_SERVICE) private _userAuthService: UserAuthInterface) {
    this.currentUserSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem(this.AUTH_USER_KEY_NAME)));
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User {
    return this.currentUserSubject.value;
  }

  IsUserLogin(): boolean {
    let currentUser = localStorage.getItem(this.AUTH_USER_KEY_NAME);
    if (currentUser) {
      return true
    }
    return false

  }

  getCurrentuser(): User {
    let currentUser = JSON.parse(localStorage.getItem(this.AUTH_USER_KEY_NAME));
    let user = new User;
    if (!currentUser) {
      return user
    }
    return currentUser ?? '';
  }

  login(code: string, password: string) {
    return this.httpService.post<BaseResponseModel<User>>(Api.LOGIN, {
      Code: code,
      Password: password
    }).pipe(map((user: any) => {
      if (user.Status == HttpStatus.Success) {
        if (user.Data && user.Data.AccessToken) {
          this._userAuthService.setAuthenticatedUser(user?.Data);
          localStorage.setItem(this.AUTH_USER_KEY_NAME, JSON.stringify(user?.Data));
        }
        return user?.Data;
      }
    }));
  }

  getApiToken() {
    let currentUser = JSON.parse(localStorage.getItem(this.AUTH_USER_KEY_NAME));
    let user = new User;
    if (!currentUser) {
      return user
    }
    return currentUser.AccessToken ?? '';
  }

  logout() {
    localStorage.removeItem(this.AUTH_USER_KEY_NAME);
    localStorage.clear();
    this.router.navigate(['/auth']);
    this.currentUserSubject.next(null);
  }
}
