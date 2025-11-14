import { Inject, Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';


import { environment } from '../../../environments/environment';
import { Auth_SERVICE, AuthenticationInterface } from 'src/app/account/auth/services/auth.interface';

@Injectable({
    providedIn: 'root',

})
export class AuthGuard {
    constructor(
        private router: Router,
        @Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface,

    ) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        const user = this.authenticationService.getCurrentuser();
        if (user && user.AccessToken) {
            // logged in so return true
            return true;
        }

        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
        return false;
    }
}
