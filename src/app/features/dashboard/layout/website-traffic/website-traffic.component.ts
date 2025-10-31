import { Component } from '@angular/core';

@Component({
  selector: 'app-website-traffic',
  templateUrl: './website-traffic.component.html',
  styleUrls: ['./website-traffic.component.scss']
})
export class WebsiteTrafficComponent {
  items = [
    { name: 'Google', value: 90 },
    { name: 'YouTube', value: 80 },
    { name: 'Instagram', value: 70 },
    { name: 'Pinterest', value: 50 },
    { name: 'Facebook', value: 65 },
    { name: 'Twitter', value: 40 }
  ];

  repeatDashes(val: number): string {
    const count = 8/2;
    return '-'.repeat(count);
  }
}
