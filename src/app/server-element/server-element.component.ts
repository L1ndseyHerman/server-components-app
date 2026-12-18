import { Component, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-server-element',
  templateUrl: './server-element.component.html',
  styleUrl: './server-element.component.css',
  encapsulation: ViewEncapsulation.Emulated, //  Emulated is the default, there's also None, Native (ShadowDom)
})
export class ServerElementComponent {
  @Input('srvElement') element: { type: string; name: string; content: string };
}
