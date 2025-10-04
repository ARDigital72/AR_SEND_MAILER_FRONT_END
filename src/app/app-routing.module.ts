import { createComponent, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { LoginComponent } from './component/auth/login/login.component';
import { RegistrationComponent } from './component/auth/registration/registration.component';
import { AuthGuard } from './Guard/auth.guard';
import { AlreadyAuthGuard } from './Guard/already/alreadyauth.guard';
import { MailComponent } from './component/mail/mail.component';
import { TagsComponent } from './component/tags/tags.component';
import { AreaComponent } from './component/area/area.component';
import { AddAreaComponent } from './component/area/add-area/add-area.component';
import { AddMailComponent } from './component/mail/add-mail/add-mail.component';
import { StatusComponent } from './component/status/status.component';
import { TemplateComponent } from './component/template/template.component';
import { CreateTemplateComponent } from './component/template/create-template/create-template.component';
import { ErrorsComponent } from './component/errors/errors.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch:'full'
  }, {
    path: 'login',
    component: LoginComponent,
    canActivate: [AlreadyAuthGuard]
  }, {
    path: 'registration',
    component: RegistrationComponent,
    canActivate: [AlreadyAuthGuard]
  }, {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  }, {
    path: 'addmail',
    component: AddMailComponent,
    canActivate: [AuthGuard]
  }, {
    path: 'mail',
    component: MailComponent,
    canActivate: [AuthGuard]
  }, {
    path: 'tags',
    component: TagsComponent,
    canActivate: [AuthGuard]
  }, {
    path: 'addarea',
    component: AddAreaComponent,
    canActivate: [AuthGuard]
  }, {
    path: 'area',
    component: AreaComponent,
    canActivate: [AuthGuard]
  },{
    path: 'status',
    component: StatusComponent,
    canActivate: [AuthGuard]
  },{
    path: 'viewtemp',
    component: TemplateComponent,
    canActivate: [AuthGuard]
  },{
    path: 'createtemp',
    component: CreateTemplateComponent,
    canActivate: [AuthGuard]
  },{
    path: 'error',
    component: ErrorsComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
