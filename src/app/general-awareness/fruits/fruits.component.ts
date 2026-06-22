import { Component } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-fruits',
  templateUrl: './fruits.component.html',
  styleUrls: ['./fruits.component.css'],
  animations: [
    trigger('slideAnimation', [
      state('left', style({ transform: 'translateX(0)', opacity: 1 })),
      state('right', style({ transform: 'translateX(0)', opacity: 1 })),
      transition('* => left', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('300ms ease-out')
      ]),
      transition('* => right', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate('300ms ease-out')
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('300ms 150ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class FruitsComponent {
  public imagearr: string[] = [];
  public fruitNames: string[] = [];
  public currentNumber = 0;
  public currentImage = "";
  public animationState = 'left';

  ngOnInit() {
    this.imagearr = [
      "/assets/fruits/avocado.png",
      "/assets/fruits/banana.png",
      "/assets/fruits/grape.png",
      "/assets/fruits/guava.png",
      "/assets/fruits/lychee.png",
      "/assets/fruits/mango.png",
      "/assets/fruits/orange.png",
      "/assets/fruits/pineapple.png",
      "/assets/fruits/watermelon.png",
      "/assets/fruits/strawberry.png",
      "/assets/fruits/peach.png"
    ];

    this.fruitNames = [
      "Avocado",
      "Banana",
      "Grape",
      "Guava",
      "Lychee",
      "Mango",
      "Orange",
      "Pineapple",
      "Watermelon",
      "Strawberry",
      "Peach"
    ];

    this.currentImage = this.imagearr[this.currentNumber];
    this.playAudio();
  }

  next(num: number) {
    if (this.currentNumber < this.imagearr.length - 1) {
      this.animationState = 'left';
      this.currentNumber++;
      this.currentImage = this.imagearr[this.currentNumber];
      this.playAudio();
    }
  }

  previous(num: number) {
    if (this.currentNumber > 0) {
      this.animationState = 'right';
      this.currentNumber--;
      this.currentImage = this.imagearr[this.currentNumber];
      this.playAudio();
    }
  }

  goToSlide(index: number) {
    if (index !== this.currentNumber) {
      this.animationState = index > this.currentNumber ? 'left' : 'right';
      this.currentNumber = index;
      this.currentImage = this.imagearr[this.currentNumber];
      this.playAudio();
    }
  }

  getFruitName(index: number): string {
    return this.fruitNames[index] || '';
  }

  onImageClick() {
    this.playAudio();
  }

  playAudio() {
    let audio = new Audio();
    audio.src = "/assets/sounds/next.mp3";
    audio.load();
    audio.play();
  }
}

