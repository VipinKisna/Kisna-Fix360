import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ScrollToModule } from '@nicky-lenaers/ngx-scroll-to';
import { LayoutsModule } from './layouts/layouts.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ToastrModule } from 'ngx-toastr';
import { ProviderList } from './app-provider-registrar';

import { AuthenticationService } from './account/auth/services/auth.service';
import { Auth_SERVICE } from './account/auth/services/auth.interface';
import { HTTP_SERVICE } from './shared/common/http.interface';
import { HttpService } from './shared/common/http.service';
import { JwtInterceptor } from './core/helpers/jwt.interceptor';
import { ErrorInterceptor } from './core/helpers/error.interceptor';
import { NgxUiLoaderConfig, NgxUiLoaderModule } from "ngx-ui-loader"; // Import NgxUiLoaderService
import { CoreModule } from './core/core.module';
import { NgxGpAutocompleteModule } from "@angular-magic/ngx-gp-autocomplete";
import { Loader } from '@googlemaps/js-api-loader';

const ngxUiLoaderConfig: NgxUiLoaderConfig = {
"bgsColor": "#0B73DF",
  "bgsOpacity": 0.5,
  "bgsPosition": "bottom-right",
  "bgsSize": 60,
  "bgsType": "pulse",
  "blur": 5,
  "delay": 0,
  "fastFadeOut": true,
  "fgsColor": "#45859E",
  "fgsPosition": "center-center",
  "fgsSize": 60,
  "fgsType": "three-strings",
  "gap": 24,
  "logoPosition": "center-center",
  "logoSize": 120,
  "logoUrl": "",
  "masterLoaderId": "master",
  "overlayBorderRadius": "0",
  "overlayColor": "rgba(40, 40, 40, 0.8)",
  "pbColor": "red",
  "pbDirection": "ltr",
  "pbThickness": 3,
  "hasProgressBar": false,
  "text": "",
  "textColor": "#FFFFFF",
  "textPosition": "center-center",
  "maxTime": -1,
  "minTime": 300
}

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    NgxUiLoaderModule.forRoot(ngxUiLoaderConfig),
    HttpClientModule,
    LayoutsModule,
    AppRoutingModule,
    CarouselModule,
    AccordionModule.forRoot(),
    TabsModule.forRoot(),
    TooltipModule.forRoot(),
    ScrollToModule.forRoot(),
    ToastrModule.forRoot(),
    CoreModule,
    NgxGpAutocompleteModule

  ],
  bootstrap: [AppComponent],
  providers: [
    {
      provide: Loader,
      useValue: new Loader({
          apiKey: "AIzaSyCFAKeMrxsK12wUVjLVMYRwXHj2o7r9EK4",
          libraries: ["places"],
      }),
  },
    ProviderList,
    {
      provide: HTTP_SERVICE,
      useClass: HttpService
    },
    {
      provide: Auth_SERVICE,
      useClass: AuthenticationService
    },
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
  ],
})
export class AppModule { }
