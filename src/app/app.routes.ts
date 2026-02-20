import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Businesses } from './components/businesses/businesses';
import { Business } from './components/business/business';
import { DatagridComponent } from './datagrid/datagrid';


export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: "businesses",
        component: Businesses
    },
    {
        path: "business/:id",
        component: Business
    },

    {   path: "datagrid",
        component: DatagridComponent }
];
