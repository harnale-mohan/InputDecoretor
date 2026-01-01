import { Component, Input, OnInit } from '@angular/core'
import { InatureCards } from '../models/modules';


@Component({
    selector : 'app-nature',
    templateUrl : './natureCards.component.html',
    styleUrls : ['./natureCards.component.scss']
})

export class natureComponent implements OnInit{

    @Input() getCards !: InatureCards;

    constructor() { }

  ngOnInit(): void {
  }
}