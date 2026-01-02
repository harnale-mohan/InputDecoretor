import { Component, Input } from "@angular/core";
import { Imobile } from "../../models/modules";



@Component({
    selector : 'app-child',
    templateUrl : './child.component.html',
    styleUrls : ['./child.component.scss'],
    
})

export class childComponent{

     @Input() mobile !: Imobile

}