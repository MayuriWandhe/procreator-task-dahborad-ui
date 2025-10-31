import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ChartData, ChartOptions, Chart, registerables } from 'chart.js';
import { TableColumn } from '../../shared/data-table/data-table.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent implements OnInit {

  kpiData = [
    {
      title: 'Total Users',
      value: '12,345',
      change: 12.5,
      changeLabel: 'vs last month',
      icon: 'people',
      color: 'primary',
      trend: 'up' as const
    },
    {
      title: 'Revenue',
      value: '$45,678',
      change: -2.3,
      changeLabel: 'vs last month',
      icon: 'attach_money',
      color: 'success',
      trend: 'down' as const
    },
    {
      title: 'Orders',
      value: '1,234',
      change: 8.7,
      changeLabel: 'vs last month',
      icon: 'shopping_cart',
      color: 'warning',
      trend: 'up' as const
    },
    {
      title: 'Conversion',
      value: '3.2%',
      change: 0.5,
      changeLabel: 'vs last month',
      icon: 'trending_up',
      color: 'accent',
      trend: 'up' as const
    }
  ];

  // ng2-charts/Chart.js registration
  private static chartJsRegistered = (() => { Chart.register(...registerables); return true; })();

  // Line chart (thisYear vs lastYear)
  lineChartData: ChartData<'line'> = {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul'],
    datasets: [
      { label:'This year', data:[9000,11000,15000,13000,20000,18000,21000], borderColor:'#111827', backgroundColor:'rgba(17,24,39,0.06)', fill:true, pointRadius:0, borderWidth:2, tension:0.3 },
      { label:'Last year', data:[8000,9500,12000,14000,12000,16000,19000], borderColor:'#9FBFF2', borderDash:[6,4], backgroundColor:'transparent', pointRadius:0, borderWidth:2, tension:0.3 }
    ]
  };
  lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top' } },
    scales: {
      x: { ticks: { color: '#9CA3AF' }, grid: { color: 'rgba(0,0,0,0.05)' } },
      y: { beginAtZero: true, ticks: { color: '#9CA3AF' }, grid: { color: 'rgba(0,0,0,0.05)' } }
    }
  };

  // Bar chart (traffic by device)
  barChartData: ChartData<'bar'> = {
    labels: ['Desktop', 'Mobile', 'Tablet', 'Linux', 'Mac', 'Windows'],
    datasets: [
      {
        label: 'Sessions',
        data: [50, 40, 10, 30, 5],
        backgroundColor: ['#6BE6D3', '#000000', '#7DBBFF', '#B899EB', '#71DD8C', '#A0BCE8'],
        borderRadius: 50,
        barThickness: 2,
        maxBarThickness: 10
      }
    ]
  };
  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true, labels: { color: '#9CA3AF' } } },
    scales: {
      x: { ticks: { color: '#9CA3AF' }, grid: { color: 'rgba(0,0,0,0.05)' } },
      y: { beginAtZero: true, ticks: { color: '#9CA3AF' }, grid: { color: 'rgba(0,0,0,0.05)' } }
    }
  };

  // Doughnut chart (traffic by region)
  doughnutChartData: ChartData<'doughnut'> = {
    labels: ['Americas', 'EMEA', 'APAC'],
    datasets: [
      {
        data: [40, 35, 25],
        backgroundColor: ['#6BE6D3', '#000000', '#7DBBFF', '#B899EB', '#71DD8C', '#A0BCE8'],
        hoverBackgroundColor: ['#6BE6D3', '#000000', '#7DBBFF', '#B899EB', '#71DD8C', '#A0BCE8']
      }
    ]
  };
  doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'right', labels: { color: '#9CA3AF' } } }
  };

  tableData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: true },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: true },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'User', status: false },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'Moderator', status: true }
  ];

  tableColumns: TableColumn[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Role', sortable: true },
    { key: 'status', label: 'Status', type: 'boolean', sortable: true }
  ];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.http.get<any>('assets/mock-data/dashboard.json').subscribe((data) => {
      this.kpiData = data?.kpis ?? this.kpiData;

      // Map fetched charts; keep tuned line datasets, only take labels if provided
      if (data?.charts?.line?.labels) {
        this.lineChartData = { ...this.lineChartData, labels: data.charts.line.labels } as ChartData<'line'>;
      }
      if (data?.charts?.bar) {
        this.barChartData = data.charts.bar as ChartData<'bar'>;
      }
      if (data?.charts?.doughnut) {
        this.doughnutChartData = data.charts.doughnut as ChartData<'doughnut'>;
      }

      this.cdr.markForCheck();
    });
  }

}
