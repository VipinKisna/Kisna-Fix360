import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UserListComponent } from './components/users/user-list.component';
import { UserRoleComponent } from './components/user-role/user-role.component';
import { UserCreateComponent } from './components/users/user-create/users-create.component';
import { UserEditComponent } from './components/users/user-edit/user-edit.component';
import { UserReadonlyComponent } from './components/users/user-readonly/user-readonly.component';
import { RealseComponent } from './components/realse/realse.component';
import { PermissionsComponent } from './components/permissions/permissions.component';

const routes: Routes = [
  {
    path: "",
    redirectTo: "users",
    pathMatch: "full",
  },
  {
    path: "users",
    component: UserListComponent,
    data: { systemName: "Userread" },
  },
  {
    path: "user-role",
    component: UserRoleComponent
  },

  {
    path: "users/create",
    component: UserCreateComponent,
  },
  {
    path: "users/edit",
    component: UserEditComponent,
  },
  {
    path: "profile-view",
    component: UserReadonlyComponent,
  },
  {
    path: "release-version",
    component: RealseComponent,
  },
  {
    path: "permissions/:id",
    component: PermissionsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserManagementRoutingModule { }
