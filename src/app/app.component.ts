import { Component } from '@angular/core';
import { Icards, InatureCards } from './shared/models/modules';
import { natureCards, techCards } from './shared/shared/data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'InputDecoretor';

  natureCardsArr : Array<InatureCards> = natureCards;

  techCardArr : Array<Icards> = techCards;
}
