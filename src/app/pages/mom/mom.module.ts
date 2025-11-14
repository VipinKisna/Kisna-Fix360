import { NgModule } from "@angular/core";
import { MomRoutingModule } from "./mom-routing.module";
import { TabsModule } from "ngx-bootstrap/tabs";
import { CKEditorModule } from "@ckeditor/ckeditor5-angular";
import { UIModule } from "src/app/shared/ui/ui.module";
import { CommonModule } from "@angular/common";
import { BsDropdownModule } from "ngx-bootstrap/dropdown";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgSelectModule } from "@ng-select/ng-select";
import { PaginationModule } from "ngx-bootstrap/pagination";
import { BsDatepickerModule } from "ngx-bootstrap/datepicker";
import { TooltipModule } from "ngx-bootstrap/tooltip";
import { NgxDaterangepickerBootstrapModule, NgxDaterangepickerLocaleService } from "ngx-daterangepicker-bootstrap";
import { ProviderList } from "./mom-provider-registrar";
import { MomEditComponent } from "./components/mom-edit/mom-edit.component";
import { CreateMomComponent } from "./components/create-mom/create-mom.component";
import { MomComponent } from "./components/mom.component";

@NgModule({
  declarations: [
    MomComponent,
    CreateMomComponent,
    MomEditComponent,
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
    MomRoutingModule,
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
export class MomModule { }
