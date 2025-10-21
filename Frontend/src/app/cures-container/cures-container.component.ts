import { Component,OnInit } from '@angular/core';
import { CardViewComponent } from '../card-view/card-view.component';
import { Subscription,interval } from 'rxjs';
import { CommonModule, NgIf } from '@angular/common';
import { CuresComponent } from '../cures/cures.component';

@Component({
  selector: 'app-cures-container',
  standalone: true,
  imports: [CardViewComponent,CommonModule,CuresComponent],
  templateUrl: './cures-container.component.html',
  styleUrl: './cures-container.component.css'
})
export class CuresContainerComponent implements OnInit  {

  factsSubscription : Subscription= new Subscription();
  prevValue : number = -1;
  selectedFact : string = '';
  diseaseSelected : boolean = false;
  selectedDisease : string = '' ;
  
  facts : Array<string> = [  
    "Black rot is caused by a bacteria, Xanthomonas campestris pv, campestris, that can infect most crucifer crops at any growth stage.",
    "Common rust is caused by the fungus Puccinia sorghi. Leaves are affected most commonly, but rust can also be found occasionally on     stems.",
    "Esca is a grape disease of mature grapevines. It is a type of grapevine trunk disease. The main fungal agents like vascular pathogens     invade the vines",
    "Gray leaf spot is a foliar disease that affects perennial, ryegrass and tall fescue. It is caused by a fungal pathogen called    Pyricularia grisea that readily infects and kills leaf blades.",
    "Leaf blight disease is caused by the fungus Helminthosporium turcicum Pass. The disease develops on sorghum leaves particularly under    humid conditions."
 ]

  ngOnInit(): void {
    this.generateFact()
    this.factsSubscription= interval(10000).subscribe(()=>{
      
     this.generateFact()

    });
  }
  generateFact = ()=>{

    const randomDecimal = Math.random();
    let scaledRandom = Math.floor(randomDecimal * (3+ 1));

    if(this.prevValue!=-1&&this.prevValue==scaledRandom) {
      scaledRandom = (scaledRandom + 1)%4;
    }
    this.prevValue = scaledRandom;
    //console.log(scaledRandom)
    this.selectedFact = this.facts[scaledRandom]
  }

  displaydisease = (name : string)=>{
    console.log(name)
    this.selectedDisease = name.toLocaleUpperCase();
    this.diseaseSelected = true;
  }

  resetDisease = ()=>{
    this.diseaseSelected = false;
  }

}
