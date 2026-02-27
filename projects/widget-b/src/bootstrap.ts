import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { WidgetBComponent } from './app/app';

bootstrapApplication(WidgetBComponent, appConfig)
  .catch((err) => console.error(err));
