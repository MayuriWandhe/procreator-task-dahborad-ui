import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  notifications = [
    { id: 1, message: 'New user registered', time: '2 min ago', read: false },
    { id: 2, message: 'System update completed', time: '1 hour ago', read: true },
    { id: 3, message: 'Payment received', time: '3 hours ago', read: false }
  ];

  unreadCount = this.notifications.filter(n => !n.read).length;

  isDark = false;

  constructor() { }

  ngOnInit(): void {
    const stored = localStorage.getItem('theme');
    this.isDark = stored === 'dark';
    this.applyTheme();
  }

  toggleNotifications(): void {
    // Toggle notification panel logic
  }

  markAsRead(notificationId: number): void {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification && !notification.read) {
      notification.read = true;
      this.unreadCount--;
    }
  }

  toggleSidenav(): void {
    const root = document.documentElement;
    root.classList.toggle('sidebar-open');
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    const root = document.documentElement;
    if (this.isDark) {
      root.classList.add('theme-dark');
    } else {
      root.classList.remove('theme-dark');
    }
  }

}
