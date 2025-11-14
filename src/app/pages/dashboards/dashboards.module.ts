import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DashboardsRoutingModule } from './dashboards-routing.module';
import { UIModule } from '../../shared/ui/ui.module';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { BsDropdownModule, BsDropdownConfig } from 'ngx-bootstrap/dropdown';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SimplebarAngularModule } from 'simplebar-angular';
import { ProviderList } from './dashboard-provider-registrar';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDaterangepickerBootstrapModule } from 'ngx-daterangepicker-bootstrap';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { DashboardComponent } from './components/dashboard.component';

@NgModule({
  declarations: [ DashboardComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DashboardsRoutingModule,
    UIModule,
    CarouselModule,
    BsDropdownModule.forRoot(),
    TooltipModule.forRoot(),
    TabsModule.forRoot(),
    CarouselModule.forRoot(),
    NgApexchartsModule,
    SimplebarAngularModule,
    ModalModule.forRoot(),
    CarouselModule.forRoot(),
    PaginationModule,
    NgSelectModule,
    NgxDaterangepickerBootstrapModule.forRoot()

  ],
  providers: [BsDropdownConfig, ProviderList],
})
export class DashboardsModule { }
