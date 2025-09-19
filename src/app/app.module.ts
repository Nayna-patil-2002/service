import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TododashbordComponent } from './shared/component/tododashbord/tododashbord.component';
import { TodoFormComponent } from './shared/component/todo-form/todo-form.component';
import { TodolistComponent } from './shared/component/todolist/todolist.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material/material.module';
import { StdformComponent } from './shared/component/stdform/stdform.component';

import { StdtabelComponent } from './shared/component/stdtabel/stdtabel.component';

@NgModule({
  declarations: [
    AppComponent,
    TododashbordComponent,
    TodoFormComponent,
    TodolistComponent,
    StdformComponent,
   
    StdtabelComponent,
      ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
