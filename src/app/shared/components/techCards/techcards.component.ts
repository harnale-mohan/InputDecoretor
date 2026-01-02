import { Component, Input} from '@angular/core'
import { Icards } from '../../models/modules'


@Component({
    selector : 'app-techcards',
    templateUrl : './techcards.component.html',
    styleUrls : ['./techcards.component.scss']
})

export class techComponent {

    @Input() getTechCards !: Icards;

    
}