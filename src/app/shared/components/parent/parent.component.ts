import { Component } from "@angular/core";
import { mobileProducts } from "../../const/data";
import { Imobile } from "../../models/modules";



@Component({
    selector : 'app-parent',
    templateUrl : './parent.component.html',
    styleUrls : ['./parent.component.scss']
})

export class parentComponent{

mobileArr : Array<Imobile> = mobileProducts
    
}