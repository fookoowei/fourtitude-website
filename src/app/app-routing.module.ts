import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DevelopmentComponent } from './pages/development/development.component';
import { DesignComponent } from './pages/design/design.component';
import { ConnectComponent } from './pages/connect/connect.component';

const routes: Routes = [
  { path: '', redirectTo: 'development', pathMatch: 'full' },
  { path: 'development', component: DevelopmentComponent },
  { path: 'design', component: DesignComponent },
  { path: 'connect', component: ConnectComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
  anchorScrolling: 'enabled',
  scrollPositionRestoration: 'enabled',
  scrollOffset: [0, 50]
})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
