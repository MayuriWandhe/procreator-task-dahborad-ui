import { Component, ChangeDetectionStrategy, AfterViewInit } from '@angular/core';
import { Chart, ChartOptions, registerables } from 'chart.js';

Chart.register(...registerables);

const DoughnutInnerGradientPlugin = {
  id: 'doughnutInnerGradient',
  beforeDraw: (chart: any) => {
    if (chart.config.type !== 'doughnut') return;
    const ctx = chart.ctx;
    const { width, height } = chart;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2;
    const grad = ctx.createRadialGradient(centerX, centerY, radius * 0.45, centerX, centerY, radius * 0.9);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    // Transparent gradient requested; skip filling the inner shading arc
    // ctx.fillStyle = grad;
    // ctx.beginPath();
    // ctx.arc(centerX, centerY, radius * 0.9, 0, Math.PI * 2);
    // ctx.fill();
    ctx.restore();
  }
};
Chart.register(DoughnutInnerGradientPlugin);

@Component({
  selector: 'app-dashboard-home',
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardHomeComponent implements AfterViewInit {
  /* --- BAR CHART (Traffic by Device) --- */
  barLabels: string[] = ['Linux','Mac','iOS','Windows','Android','Other'];
  barDatasets: any[] = [
    {
      label: 'Sessions',
      data: [12000, 26000, 21000, 30000, 12000, 23000],
      backgroundColor: [
        'rgba(151, 209, 255, 1)', // blue-ish
        'rgba(96, 224, 194, 1)',  // teal
        '#000000',                // black
        'rgba(134, 193, 255, 1)', // sky blue
        'rgba(198,166,255,1)',    // purple
        'rgba(143,237,184,1)'     // green
      ],
      borderRadius: 12,
      borderSkipped: false,
      maxBarThickness: 48
    }
  ];

  barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true, mode: 'index', intersect: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#9CA3AF', padding: 8 }
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.03)', drawBorder: false },
        // @ts-ignore callback signature is acceptable for Chart.js runtime
        ticks: { color: '#9CA3AF', callback: (val: any) => { return val; }, padding: 8 }
      }
    },
    layout: { padding: { top: 8, bottom: 8, left: 8, right: 8 } }
  };

  /* --- DOUGHNUT CHART (Traffic by Location) --- */
  doughnutLabels: string[] = ['United States','Canada','Mexico','Other'];
  doughnutData = [52.1, 22.8, 13.9, 11.2];

  doughnutDatasets: any[] = [{
    data: this.doughnutData,
    backgroundColor: ['#111827','rgba(99, 150, 255, 1)','rgba(129, 216, 179, 1)','rgba(159, 191, 242, 1)'],
    hoverOffset: 6
  }];

  doughnutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: { position: 'right', labels: { color: '#6B7280', boxWidth: 12, padding: 12 } },
      tooltip: { callbacks: { label: function(context) {
        const label = (context as any).label || '';
        const value = (context as any).parsed;
        return `${label}: ${value}%`;
      }}}
    },
    layout: { padding: 10 }
  };

  ngAfterViewInit(): void {}
}
