import { Component } from '@angular/core';

@Component({
  selector: 'app-shapes',
  templateUrl: './shapes.component.html',
  styleUrls: ['./shapes.component.css']
})
export class ShapesComponent {

  public imagearr: any[] = [];
  public shapeNamearr: any[] = [];
  public currentNumber = 0;
  public currentImage = "";
  public currentName = "";
  public showCelebration = false;
  public animateShape = false;

  constructor() { }

  ngOnInit() {
    this.imagearr = [
      "/assets/maths/shapes/circle.png",
      "/assets/maths/shapes/rectangle.png",
      "/assets/maths/shapes/square.png",
      "/assets/maths/shapes/ellipse.png",
      "/assets/maths/shapes/favourite.png",
      "/assets/maths/shapes/heart.png",
      "/assets/maths/shapes/oval.png",
      "/assets/maths/shapes/parallelogram.png",
      "/assets/maths/shapes/pentagon.png",
      "/assets/maths/shapes/rhombus.png",
      "/assets/maths/shapes/triangle.png"
    ];

    this.shapeNamearr = [
      "Circle",
      "Rectangle",
      "Square",
      "Ellipse",
      "Star",
      "Heart",
      "Oval",
      "Parallelogram",
      "Pentagon",
      "Rhombus",
      "Triangle"
    ];

    this.currentImage = this.imagearr[this.currentNumber];
    this.currentName = this.shapeNamearr[this.currentNumber];
    this.speakShapeName();
  }

  playAudio() {
    let audio = new Audio();
    audio.src = "/assets/sounds/next.mp3";
    audio.load();
    audio.play();
  }

  next() {
    if (this.currentNumber < this.imagearr.length - 1) {
      this.animateShape = true;
      setTimeout(() => this.animateShape = false, 600);
      
      // Show celebration at the end
      if (this.currentNumber === this.imagearr.length - 2) {
        this.showCelebration = true;
        setTimeout(() => this.showCelebration = false, 2000);
      }
      
      this.currentNumber++;
      this.currentImage = this.imagearr[this.currentNumber];
      this.currentName = this.shapeNamearr[this.currentNumber];
      this.speakShapeName();
    }
  }

  previous() {
    if (this.currentNumber > 0) {
      this.animateShape = true;
      setTimeout(() => this.animateShape = false, 600);
      
      this.currentNumber--;
      this.currentImage = this.imagearr[this.currentNumber];
      this.currentName = this.shapeNamearr[this.currentNumber];
      this.speakShapeName();
    }
  }

  onShapeClick() {
    this.speakShapeName();
    // Add a small bounce effect
    this.animateShape = true;
    setTimeout(() => this.animateShape = false, 600);
  }

  speakShapeName() {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(this.currentName);
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  }
}
