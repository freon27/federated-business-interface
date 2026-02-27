import { Component, signal } from '@angular/core';

@Component({
  selector: 'widget-b-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class WidgetBComponent {
  protected readonly title = signal('widget-b');
}
