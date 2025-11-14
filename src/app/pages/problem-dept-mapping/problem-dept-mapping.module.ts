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
import { ProblemDeptRoutingModule } from './problem-dept-mapping-routing.module';
import { ProviderList } from './problem-dept-mapping-provider-registrar';
import { ProblemDeptComponent } from './components/problem-dept/problem-dept.component';
import { CreateProblemComponent } from './components/problem-dept/create-problem/create-problem.component';
import { UpdateProblemComponent } from './components/problem-dept/update-problem/update-problem.component';

@NgModule({
  declarations: [
    ProblemDeptComponent,
    CreateProblemComponent,
    UpdateProblemComponent
  ],
  imports: [
    CommonModule,
    ProblemDeptRoutingModule,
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
export class ProblemDeptModule { }
