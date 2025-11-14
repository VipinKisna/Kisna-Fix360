import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'dashboards', pathMatch: 'full' },
  { path: 'dashboards', loadChildren: () => import('./dashboards/dashboards.module').then(m => m.DashboardsModule) },
  { path: 'user-management', loadChildren: () => import('./settings/user-management/user-management.module').then(m => m.UserManagementModule) },
  { path: 'complaints', loadChildren: () => import('./complaints/complaints.module').then(m => m.ComplaintsModule) },
  { path: 'department-problem', loadChildren: () => import('./problem-dept-mapping/problem-dept-mapping.module').then(m => m.ProblemDeptModule) },
  { path: 'complaint-type', loadChildren: () => import('./complaint-type/complaint-type.module').then(m => m.ComplaintTypeModule) },
  { path: 'reports', loadChildren: () => import('./reports/report.module').then(m => m.ReportModule) },
  { path: 'mom', loadChildren: () => import('./mom/mom.module').then(m => m.MomModule) },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
