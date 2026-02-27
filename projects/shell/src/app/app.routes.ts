import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation-v4';

export const routes: Routes = [
  {
    path: 'x',
    loadComponent: () => loadRemoteModule('widget-a', './Component').then((m) =>  m.WidgetAComponent),
  },
  {
    path: 'y',
    loadComponent: () => loadRemoteModule('widget-b', './Component').then((m) =>  m.WidgetBComponent),
  }
];
