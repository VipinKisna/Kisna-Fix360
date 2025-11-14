import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {  ComplaintTypeListComponent } from './components/complaints-type-list/complaints-type-list.component';
import { UpsertComplaintTypeComponent } from './components/complaints-type-list/upsert-complaint-type/upsert-complaint-type/upsert-complaint-type.component';


const routes: Routes = [
{  path:'',  component: ComplaintTypeListComponent},
{  path:'complaint-type-list', component: ComplaintTypeListComponent},
{  path:'create', component: UpsertComplaintTypeComponent}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class  ComplaintTypeRoutingModule { }
