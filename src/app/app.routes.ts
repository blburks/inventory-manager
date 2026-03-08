import { Routes } from '@angular/router';
import { ObjectList } from './objects/object-list/object-list';
import { ObjectDetail } from './objects/object-detail/object-detail';
import { ObjectCreate } from './objects/object-create/object-create';
import { ObjectEdit } from './objects/object-edit/object-edit';
import { Login } from './auth/login/login';
import { NotFound } from './shared/not-found/not-found';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'objects', component: ObjectList },
  { path: 'objects/create', component: ObjectCreate },
  { path: 'objects/:id', component: ObjectDetail },
  { path: 'objects/:id/edit', component: ObjectEdit },
  { path: 'login', component: Login },
  { path: '**', component: NotFound }
];