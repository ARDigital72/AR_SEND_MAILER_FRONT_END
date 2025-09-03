import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { LoginComponent } from './component/auth/login/login.component';
import { RegistrationComponent } from './component/auth/registration/registration.component';
import { AuthGuard } from './Guard/auth.guard';
import { AlreadyAuthGuard } from './Guard/already/alreadyauth.guard';
import { MailComponent } from './component/mail/mail.component';

const routes: Routes = [
  {
    path: '',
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
    path: 'mail',
    component: MailComponent,
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
