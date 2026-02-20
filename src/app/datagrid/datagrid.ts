import { Component, OnInit } from '@angular/core';
import { WebService } from '../services/web-service';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, ModuleRegistry } from 'ag-grid-community';
import { AllCommunityModule } from 'ag-grid-community';
import { HttpErrorResponse } from '@angular/common/http';

ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-datagrid',
  standalone: true,
  imports: [AgGridAngular],
  templateUrl: './datagrid.html',
  styleUrls: ['./datagrid.css']
})
export class DatagridComponent implements OnInit {
  columnDefs: ColDef[] = [
    { field: 'name', filter: true, floatingFilter: true },
    { field: 'town', filter: true, floatingFilter: true },
    { field: 'rating', filter: true, floatingFilter: true },
    { field: 'num_employees', headerName: 'Workforce', filter: true },
    { valueGetter: 'data.profit[0].gross', headerName: '2022 Profit' },
    { valueGetter: 'data.profit[1].gross', headerName: '2023 Profit' },
    { valueGetter: 'data.profit[2].gross', headerName: '2024 Profit' }
  ];

  rowData: any[] = [];

  // Pagination config
  pagination = true;
  paginationPageSize = 10;
  paginationPageSizeSelector = [10, 25, 50];

  constructor(private webService: WebService) { }

  ngOnInit(): void {
    // Call getBusinesses without page parameter to get all businesses
    this.webService.getBusinesses().subscribe({
      next: (response: any) => {
        // Handle response - might be array or object with businesses property
        if (Array.isArray(response)) {
          this.rowData = response;
        } else if (response && response.businesses) {
          this.rowData = response.businesses;
        } else {
          console.error('Unexpected response format:', response);
          this.rowData = [];
        }
      },
      error: (error: HttpErrorResponse) => {
        console.error('Error fetching businesses:', error);
        this.rowData = [];
      }
    });
  }
}