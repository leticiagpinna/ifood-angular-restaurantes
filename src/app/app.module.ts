import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { LanchesComponent } from './lanches/lanches.component';

// This file is no longer needed for standalone bootstrap.
// Remove its usage and use bootstrapApplication in main.ts.

const routes: Routes = [
  { path: 'lanches', component: LanchesComponent },
  { path: '', redirectTo: '/lanches', pathMatch: 'full' }
];

@NgModule({
  declarations: [
    AppComponent,
    LanchesComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes)
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
