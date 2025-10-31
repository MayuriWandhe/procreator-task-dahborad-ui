import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-kpi-card',
  templateUrl: './kpi-card.component.html',
  styleUrls: ['./kpi-card.component.scss']
})
export class KpiCardComponent implements OnInit {

  // Backward-compat inputs (legacy)
  @Input() title: string = '';
  @Input() color: string = 'primary';
  @Input() icon: string = '';
  @Input() changeLabel: string = '';
  @Input() trend: 'up' | 'down' | 'neutral' = 'neutral';

  // New API inputs
  @Input() label: string = '';
  @Input() value: string | number = '';
  private _changeRaw: number = 0;
  @Input() set change(val: number) { this._changeRaw = val ?? 0; }
  get change(): number { const v = this._changeRaw || 0; return Math.abs(v) > 1 ? v / 100 : v; }
  @Input() bgClass: string = '';

  constructor() { }

  ngOnInit(): void {
    // Bridge legacy -> new API
    if (!this.label && this.title) {
      this.label = this.title;
    }
    if (!this.bgClass && this.color) {
      this.bgClass = this.mapColorToBg(this.color);
    }
  }

  private mapColorToBg(c: string): string {
    switch ((c || '').toLowerCase()) {
      case 'primary': return 'bg-blue';
      case 'success': return 'bg-green';
      case 'warning': return 'bg-sky';
      case 'accent': return 'bg-purple';
      default: return 'bg-blue';
    }
  }

}
