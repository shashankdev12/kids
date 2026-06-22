import { Component, ViewChild, ElementRef } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { Location } from '@angular/common';

interface FamilyMember {
  name: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-family',
  templateUrl: './family.component.html',
  styleUrls: ['./family.component.css'],
  animations: [
    trigger('slideAnimation', [
      transition(':increment', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':decrement', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ])
  ]
})
export class FamilyComponent {
  @ViewChild('audioRef') audioRef!: ElementRef<HTMLAudioElement>;

  public familyMembers: FamilyMember[] = [];
  public currentNumber = 0;
  public currentImage = "";
  public animationState = 0;

  constructor(private location: Location) {}

  ngOnInit() {
    this.familyMembers = [
      {
        name: "Baby Boy",
        description: "A cute little baby boy 👶",
        image: "/assets/family/baby-boy.png"
      },
      {
        name: "Baby Girl",
        description: "A sweet little baby girl 👶",
        image: "/assets/family/baby-girl.png"
      },
      {
        name: "Dad",
        description: "Our loving father 👨",
        image: "/assets/family/dad.png"
      },
      {
        name: "Mother",
        description: "Our caring mother 👩",
        image: "/assets/family/mother.png"
      },
      {
        name: "Uncle",
        description: "Our fun uncle 👨",
        image: "/assets/family/uncle.png"
      },
      {
        name: "Aunty",
        description: "Our kind aunty 👩",
        image: "/assets/family/aunty.png"
      },
      {
        name: "Brother",
        description: "Our playful brother 👦",
        image: "/assets/family/boy.png"
      },
      {
        name: "Sister",
        description: "Our lovely sister 👧",
        image: "/assets/family/sister.png"
      },
      {
        name: "Grandfather",
        description: "Our wise grandfather 👴",
        image: "/assets/family/old-man.png"
      },
      {
        name: "Grandmother",
        description: "Our sweet grandmother 👵",
        image: "/assets/family/old-woman.png"
      },
      {
        name: "Family",
        description: "Our happy family together! 👨‍👩‍👧‍👦",
        image: "/assets/family/family.png"
      }
    ];
    
    this.currentImage = this.familyMembers[this.currentNumber].image;
  }

  next() {
    if (this.currentNumber < this.familyMembers.length - 1) {
      this.currentNumber++;
      this.animationState++;
      this.currentImage = this.familyMembers[this.currentNumber].image;
    }
  }

  previous() {
    if (this.currentNumber > 0) {
      this.currentNumber--;
      this.animationState--;
      this.currentImage = this.familyMembers[this.currentNumber].image;
    }
  }

  goToSlide(index: number) {
    if (index !== this.currentNumber) {
      this.animationState = index > this.currentNumber ? this.animationState + 1 : this.animationState - 1;
      this.currentNumber = index;
      this.currentImage = this.familyMembers[this.currentNumber].image;
    }
  }

  playSound() {
    if (this.audioRef?.nativeElement) {
      this.audioRef.nativeElement.currentTime = 0;
      this.audioRef.nativeElement.play();
    }
  }

  goBack() {
    this.location.back();
  }
}
