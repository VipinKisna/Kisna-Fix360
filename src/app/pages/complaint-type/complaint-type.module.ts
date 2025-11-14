import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { NgSelectModule } from '@ng-select/ng-select';
import { UIModule } from 'src/app/shared/ui/ui.module';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { AlertModule } from 'ngx-bootstrap/alert';
import { ComplaintTypeRoutingModule } from './complaint-type-routing.module';
import { ProviderList } from './complaint-type-provider-registrar';
import { ComplaintTypeListComponent } from './components/complaints-type-list/complaints-type-list.component';
import { UpsertComplaintTypeComponent } from './components/complaints-type-list/upsert-complaint-type/upsert-complaint-type/upsert-complaint-type.component';

@NgModule({
  declarations: [ComplaintTypeListComponent, UpsertComplaintTypeComponent],
  imports: [
    CommonModule,
    ComplaintTypeRoutingModule,
    BsDropdownModule,
    PaginationModule,
    NgSelectModule,
    FormsModule,
    UIModule,
    ReactiveFormsModule,
    ModalModule,
    TabsModule,
    AlertModule
  ],
  providers: [ProviderList]
})
export class ComplaintTypeModule { }
