import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { NgChartsModule } from 'ng2-charts';
import { CoreModule } from '../../core/core.module';
import { SharedModule } from '../../shared/shared.module';

import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { HeaderComponent } from './layout/header/header.component';
import { RightbarComponent } from './layout/rightbar/rightbar.component';
import { DashboardComponent } from './dashboard.component';
import { LayoutComponent } from './layout/layout.component';
import { WebsiteTrafficComponent } from './layout/website-traffic/website-traffic.component';
import { DashboardHomeComponent } from './dashboard-home/dashboard-home.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        component: DashboardComponent
      }
    ]
  }
];

@NgModule({
  declarations: [
    SidebarComponent,
    HeaderComponent,
    RightbarComponent,
    DashboardComponent,
    LayoutComponent,
    WebsiteTrafficComponent,
    DashboardHomeComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    NgChartsModule,
    CoreModule,
    SharedModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    SidebarComponent,
    HeaderComponent,
    RightbarComponent,
    WebsiteTrafficComponent,
    DashboardHomeComponent
  ]
})
export class DashboardModule { }
