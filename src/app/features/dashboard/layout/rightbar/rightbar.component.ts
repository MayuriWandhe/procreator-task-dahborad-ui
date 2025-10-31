import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-rightbar',
  templateUrl: './rightbar.component.html',
  styleUrls: ['./rightbar.component.scss']
})
export class RightbarComponent implements OnInit {

  recentActivities = [
    { action: 'User login', user: 'John Doe', time: '2 min ago', type: 'login' },
    { action: 'File uploaded', user: 'Jane Smith', time: '5 min ago', type: 'upload' },
    { action: 'Report generated', user: 'Mike Johnson', time: '10 min ago', type: 'report' },
    { action: 'Settings updated', user: 'Sarah Wilson', time: '15 min ago', type: 'settings' }
  ];

  onlineUsers = [
    { name: 'John Doe', status: 'online', avatar: 'JD' },
    { name: 'Jane Smith', status: 'away', avatar: 'JS' },
    { name: 'Mike Johnson', status: 'online', avatar: 'MJ' },
    { name: 'Sarah Wilson', status: 'busy', avatar: 'SW' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'online': return '#4caf50';
      case 'away': return '#ff9800';
      case 'busy': return '#f44336';
      default: return '#9e9e9e';
    }
  }

  getActivityIcon(type: string): string {
    switch (type) {
      case 'login': return 'login';
      case 'upload': return 'cloud_upload';
      case 'report': return 'assessment';
      case 'settings': return 'settings';
      default: return 'info';
    }
  }

}
