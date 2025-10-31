import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  menuItems = [
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'analytics', label: 'Analytics', route: '/analytics' },
    { icon: 'bar_chart', label: 'Reports', route: '/reports' },
    { icon: 'settings', label: 'Settings', route: '/settings' },
    { icon: 'account_circle', label: 'Profile', route: '/profile' },
    { icon: 'help', label: 'Help', route: '/help' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
