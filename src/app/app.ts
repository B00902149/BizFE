import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Businesses } from "./components/businesses/businesses";
import { Navigation } from "./components/navigation/navigation";
import { BusinessData } from './services/business-data';
import { WebService } from './services/web-service';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { provideGlobalGridOptions } from 'ag-grid-community';


ModuleRegistry.registerModules([AllCommunityModule]);
provideGlobalGridOptions({ theme: "legacy" });

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation, AgGridAngular],
  providers: [BusinessData, WebService],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  headings: ColDef[] = [
    { field: "name" },
    { field: "town", filter: true, floatingFilter: true },
    { field: "rating" },
    { field: "num_employees", headerName: "Employees" },
    { valueGetter: "data.profit[0].gross", headerName: "2022" },
    { valueGetter: "data.profit[1].gross", headerName: "2023" },
    { valueGetter: "data.profit[2].gross", headerName: "2024" }
  ]
  data: any = [];
  pagination = true;
  paginationPageSize = 10;
  paginationPageSizeSelector = [10, 25, 50];

  protected title = "bizFE";

  constructor(private webService: WebService) {}
  // constructor(private businessData: BusinessData) {}
  
  ngOnInit() {
    this.webService.getBusinesses().subscribe( (response) => {
      this.data = response;;
  })
}
}
