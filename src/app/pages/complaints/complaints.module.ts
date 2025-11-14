import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { NgSelectModule } from '@ng-select/ng-select';
import { UIModule } from 'src/app/shared/ui/ui.module';
import { ComplaintsRoutingModule } from './complaints-routing.module';
import { ProviderList } from './complaints-provider-registrar';
import { ComplaintListComponent } from './components/complaints-list.component';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { AlertModule } from 'ngx-bootstrap/alert';
import { NgApexchartsModule } from 'ng-apexcharts';
import { CreateComplaintComponent } from './components/create-complaint/create-complaint.component';
import { UpdateComplaintComponent } from './components/update-complaint/update-complaint.component';
import { ViewComplaintComponent } from './components/view-complaint/view-complaint.component';
import { FeedbackComponent } from './components/feedback/feedback.component';
import { TranferComplaintComponent } from './components/tranfer-complaint/tranfer-complaint.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { ActivityLogComponent } from './components/activity-log/log-complaint.component';

@NgModule({
  declarations: [
    ComplaintListComponent,
    CreateComplaintComponent,
    UpdateComplaintComponent,
    ActivityLogComponent,
    ViewComplaintComponent,
    FeedbackComponent,
    TranferComplaintComponent,
  ],
  imports: [
    CommonModule,
    ComplaintsRoutingModule,
    BsDropdownModule,
    PaginationModule,
    NgSelectModule,
    UIModule,
    FormsModule,
    ReactiveFormsModule,
    ModalModule,
    BsDatepickerModule,
    NgApexchartsModule,
    TabsModule,
    AlertModule,
    NgbPaginationModule,
    CKEditorModule
  ],
  providers: [ProviderList]
})
export class ComplaintsModule { }
