import { Routes } from '@angular/router';
import { ChefsComponent } from './components/chefs/chefs';
import { RentComponent } from './components/rent/rent';
import { ChefDetailsComponent } from './components/chef-details/chef-details';
import { RentListComponent } from './components/rent-list/rent-list';
import { ChefAddComponent } from './components/chef-add/chef-add';
import { ChefListAdminComponent } from './components/chef-list-admin/chef-list-admin';
import { HomeComponent } from './components/home/home';

export const routes: Routes = [
  { path: 'chefs', component: ChefsComponent },
  { path: 'chef/:id', component: ChefDetailsComponent },
  { path: 'rent', component: RentComponent },
  { path: 'admin/rentals', component: RentListComponent },
  { path: 'admin/chefs', component: ChefListAdminComponent },
  { path: 'admin/chefs/add', component: ChefAddComponent },
  { path: '', component: HomeComponent }
];
