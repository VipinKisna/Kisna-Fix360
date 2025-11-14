import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { UserListComponent } from "./components/users/user-list.component";
import { UserManagementRoutingModule } from "./user-management-routing.module";
import { ProviderList } from "./user-management-provider-registrar";
import { UIModule } from "src/app/shared/ui/ui.module";
import { UserRoleComponent } from './components/user-role/user-role.component';
import { BsDropdownModule } from "ngx-bootstrap/dropdown";
import { UserCreateComponent } from "./components/users/user-create/users-create.component";
import { NgSelectModule } from "@ng-select/ng-select";
import { UserEditComponent } from "./components/users/user-edit/user-edit.component";
import { TabsModule } from "ngx-bootstrap/tabs";
import { BsDatepickerModule } from "ngx-bootstrap/datepicker";
import { UserReadonlyComponent } from "./components/users/user-readonly/user-readonly.component";
import { NgxDaterangepickerLocaleService, NgxDaterangepickerBootstrapModule } from "ngx-daterangepicker-bootstrap";
import { TooltipModule } from "ngx-bootstrap/tooltip";
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { RealseComponent } from "./components/realse/realse.component";
import { PermissionsComponent } from "./components/permissions/permissions.component";

@NgModule({
  declarations: [
    UserListComponent,
    UserRoleComponent,
    UserCreateComponent,
    UserEditComponent,
    UserReadonlyComponent,
    RealseComponent,
    PermissionsComponent
  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    BsDropdownModule,
    CommonModule,
    UIModule,
    CKEditorModule,
    TabsModule,
    UserManagementRoutingModule,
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
export class UserManagementModule { }
