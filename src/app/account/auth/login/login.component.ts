import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth_SERVICE, AuthenticationInterface } from '../services/auth.interface';
import { LoaderService } from 'src/app/core/services/loader.service';
import { loginDetailModel } from '../model/login-detail.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginForm: UntypedFormGroup;
  submitted: boolean = false;
  error: string = '';
  returnUrl: string;
  loginDetails: loginDetailModel;

  constructor(private formBuilder: UntypedFormBuilder,
    private _loaderService: LoaderService,
    private _route: ActivatedRoute, private router: Router,
    @Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface
  ) { }

  get f() { return this.loginForm.controls; }

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      code: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
    this._route.params.subscribe(params => {
      const encodedLoginDetails = params['encodedLoginDetails'];
      if (encodedLoginDetails) {
        const decodedString = atob(encodedLoginDetails);
        this.loginDetails = JSON.parse(decodedString);
        if (this.loginDetails) {
          this.autoLogin(this.loginDetails);
        }
      }
    });
    this.returnUrl = this._route.snapshot.queryParams['returnUrl'] || '/';
  }

  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.loginForm.invalid) {
      return;
    } else {
      this._loaderService.isLoading.next(true);
      this.authenticationService.login(this.f.code.value, this.f.password.value).subscribe((response: any) => {
        if (response) {
          this._loaderService.isLoading.next(false);
          this.router.navigate(['/dashboards']);
        } else {
          this.error = 'Username or password is incorrect';
        }
      },
        (error: string) => {
          this.error = error ? 'Something wrong!' : '';
        });
    }
  }

  autoLogin(model: loginDetailModel) {
    this._loaderService.isLoading.next(true);
    this.authenticationService.login(model.email, model.password).subscribe((response: any) => {
      if (response) {
        this._loaderService.isLoading.next(false);
        this.router.navigate(['/complaints']);
      } else {
        this.error = 'Username or password is incorrect';
      }
    },
      (error: string) => {
        this.error = error ? 'Something wrong!' : '';
      });
  }

  showPassword(passwordElement: HTMLInputElement, passwordIcon: HTMLInputElement) {
    if (!passwordElement) {
      return;
    }
    if (passwordElement.type == 'password') {
      passwordElement.type = 'text';
      passwordIcon.classList.remove('mdi-eye-outline');
      passwordIcon.classList.add('mdi-eye-off-outline');
    }
    else {
      passwordElement.type = 'password';
      passwordIcon.classList.remove('mdi-eye-off-outline');
      passwordIcon.classList.add('mdi-eye-outline');
    }
  }
}
