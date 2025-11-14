import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProblemDeptComponent } from './components/problem-dept/problem-dept.component';
import { CreateProblemComponent } from './components/problem-dept/create-problem/create-problem.component';
import { UpdateProblemComponent } from './components/problem-dept/update-problem/update-problem.component';

const routes: Routes = [
  { path: '', redirectTo: 'problems', pathMatch: 'full' },
  { path: 'problems', component: ProblemDeptComponent },
  { path: 'create', component: CreateProblemComponent },
  { path: 'update', component: UpdateProblemComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProblemDeptRoutingModule { }
