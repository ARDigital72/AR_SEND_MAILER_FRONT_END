import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { PasswordModule } from 'primeng/password';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import { BadgeModule } from 'primeng/badge';
import { DialogModule } from 'primeng/dialog';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CheckboxModule } from 'primeng/checkbox';

import { DashboardComponent } from './component/dashboard/dashboard.component';
import { HeaderComponent } from './component/layout/header/header.component';
import { FooterComponent } from './component/layout/footer/footer.component';
import { SidebarComponent } from './component/layout/sidebar/sidebar.component';
import { LoginComponent } from './component/auth/login/login.component';
import { RegistrationComponent } from './component/auth/registration/registration.component';
import { MailComponent } from './component/mail/mail.component';

import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from './services/auth/auth.service';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './interceptor/auth.interceptor';
import { CapitalizePipe } from './pipe/capitalize/capitalize.pipe';
import { TagsComponent } from './component/tags/tags.component';
import { AreaComponent } from './component/area/area.component';
import { AddAreaComponent } from './component/area/add-area/add-area.component';
import { AddMailComponent } from './component/mail/add-mail/add-mail.component';
import { StatusComponent } from './component/status/status.component';
import { ErrorsComponent } from './component/errors/errors.component';
import { TemplateComponent } from './component/template/template.component';
import { CreateTemplateComponent } from './component/template/create-template/create-template.component';
import { StatusInterceptor } from './interceptor/status.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    CapitalizePipe,
    DashboardComponent,
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    LoginComponent,
    RegistrationComponent,
    MailComponent,
    TagsComponent,
    AreaComponent,
    AddAreaComponent,
    AddMailComponent,
    StatusComponent,
    ErrorsComponent,
    TemplateComponent,
    CreateTemplateComponent,
  ],
  imports: [
    HttpClientModule,
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    CardModule,
    PasswordModule,
    TableModule,
    InputTextModule,
    TooltipModule,
    DropdownModule,
    MultiSelectModule,
    BadgeModule,
    DialogModule,
    RadioButtonModule,
    CheckboxModule
  ],
  providers: [AuthService, {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  }, { provide: HTTP_INTERCEPTORS, useClass: StatusInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
