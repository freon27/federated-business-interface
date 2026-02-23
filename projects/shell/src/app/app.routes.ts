import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation-v4';

export const routes: Routes = [
  {
    path: 'x',
    loadComponent: () => loadRemoteModule('widget-a', './Component').then((m) => {
        console.log(m);
        
        return m.WidgetAComponent;
    }),
  },
  {
    path: '**',
    redirectTo: 'x',
  }
];
