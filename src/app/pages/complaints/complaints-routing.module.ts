import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComplaintListComponent } from './components/complaints-list.component';
import { ViewComplaintComponent } from './components/view-complaint/view-complaint.component';

const routes: Routes = [
  { path: '', component: ComplaintListComponent },
  { path: 'complaint-list', component: ComplaintListComponent },
  { path: 'view', component: ViewComplaintComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ComplaintsRoutingModule { }
