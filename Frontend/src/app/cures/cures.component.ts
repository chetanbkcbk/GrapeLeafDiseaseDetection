import { NgFor,NgIf } from '@angular/common';
import { Component, Input,OnInit } from '@angular/core';
import { RemediesProviderService } from '../remedies-provider.service';

@Component({
  selector: 'app-cures',
  standalone: true,
  imports: [NgFor,NgIf],
  templateUrl: './cures.component.html',
  styleUrl: './cures.component.css'
})
export class CuresComponent implements OnInit {

  @Input()
  diseaseName : string = "";
  // steps = [
  //   {
  //     title: 'Water the Plants regularly',
  //     description: 'In the tranquil morning hours, when the world still slumbers beneath the blanket of dawn, there exists a gentle ritual, whispered only by the rustling leaves and the soft sigh of earth. It is the quiet communion between caretaker and garden, a dance of sustenance and life. With tender hands, she cradles the watering can, its spout a conduit of vitality. Each droplet, a promise of growth, trickles down to meet the thirsty soil below, awakening dormant roots and coaxing fragile shoots towards the suns warm embrace. Through the rhythmic cadence of her steps, she bestows upon her green charges the elixir of life, a simple yet profound act of nurturing love. And as the day unfurls its vibrant tapestry, the garden, grateful and resplendent, flourishes beneath her tender touch, a testament to the power of steadfast care.',
  //     image : '../../assets/bg.jpg'
  //   },
  //   {
  //     title: 'Step 2',
  //     description: 'Description of step 2.',
  //     image : '../../assets/bg.jpg'
  //   },
  //   {
  //     title: 'Step 3',
  //     description: 'Description of step 3.',
  //     image : '../../assets/bg.jpg'
  //   }
  //   // Add more steps as needed
  // ];

  steps :any[] = []
  constructor(private remediesProvide : RemediesProviderService){}
  ngOnInit(): void {

  this.steps = this.remediesProvide.returnDisease(this.diseaseName) 
  
    
  }

  expandedStepIndex = 0;

  toggleStep(index: number) {
    if (this.expandedStepIndex === index) {
      this.expandedStepIndex = -1;
    } else {
      this.expandedStepIndex = index;
    }
  }
}
