import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ViewComplaintComponent } from './components/view-complaint/view-complaint.component';
import { ReportComponent } from './components/report-list/reports-list.component';

const routes: Routes = [
  {
    path: "",
    component: ReportComponent,
  },
  {
    path: "view",
    component: ViewComplaintComponent,
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportRoutingModule { }
