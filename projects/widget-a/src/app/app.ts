import { Component, signal } from '@angular/core';

@Component({
  selector: 'widget-a-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class WidgetAComponent {
  protected readonly title = signal('widget-a');
}
