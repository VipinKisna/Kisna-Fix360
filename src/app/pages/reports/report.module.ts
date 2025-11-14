import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ReportRoutingModule } from "./report-routing.module";
import { ProviderList } from "./report-provider-registrar";
import { UIModule } from "src/app/shared/ui/ui.module";
import { BsDropdownModule } from "ngx-bootstrap/dropdown";
import { NgSelectModule } from "@ng-select/ng-select";
import { TabsModule } from "ngx-bootstrap/tabs";
import { BsDatepickerModule } from "ngx-bootstrap/datepicker";
import { NgxDaterangepickerLocaleService, NgxDaterangepickerBootstrapModule } from "ngx-daterangepicker-bootstrap";
import { TooltipModule } from "ngx-bootstrap/tooltip";
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { ViewComplaintComponent } from "./components/view-complaint/view-complaint.component";
import { ReportComponent } from "./components/report-list/reports-list.component";

@NgModule({
  declarations: [
    ReportComponent,
    ViewComplaintComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    BsDropdownModule,
    CommonModule,
    UIModule,
    CKEditorModule,
    TabsModule,
    ReportRoutingModule,
    NgSelectModule,
    PaginationModule.forRoot(),
    BsDatepickerModule.forRoot(),
    TooltipModule,
    NgxDaterangepickerBootstrapModule.forRoot()

  ],
  providers: [
    ProviderList, NgxDaterangepickerLocaleService
  ]
})
export class ReportModule { }
