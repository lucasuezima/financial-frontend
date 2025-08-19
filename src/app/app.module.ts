// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';

// IMPORTANDO COMPONENTES STANDALONE

import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { AppComponent } from './components/app/app.component';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule,

    // componentes standalone importados aqui
    AppComponent,
    LoginComponent,
    RegisterComponent
  ],
  bootstrap: [AppComponent] // inicializa o AppComponent
})
export class AppModule { }
