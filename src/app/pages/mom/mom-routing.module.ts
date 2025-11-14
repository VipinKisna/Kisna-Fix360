import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CreateMomComponent } from './components/create-mom/create-mom.component';
import { MomEditComponent } from './components/mom-edit/mom-edit.component';
import { MomComponent } from './components/mom.component';

const routes: Routes = [
  {
    path: "",
    component: MomComponent,
    data: { systemName: "MOMread" },
  },
  {
    path: "create",
    component: CreateMomComponent,
    data: { systemName: "MOMCreate" },
  },
  {
    path: "edit",
    component: MomEditComponent,
    data: { systemName: "MOMEdit" },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MomRoutingModule { }
