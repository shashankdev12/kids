import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import {
  trigger, transition, animate, keyframes, style
} from '@angular/animations';

@Component({
  selector: 'app-shapes',
  templateUrl: './shapes.component.html',
  styleUrls: ['./shapes.component.css'],
  animations: [
    trigger('shapeAnim', [
      transition('* => *', [
        animate('480ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0.4) rotate(-12deg)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.1) rotate(4deg)',  opacity: 1, offset: 0.7 }),
          style({ transform: 'scale(1)   rotate(0deg)',  opacity: 1, offset: 1 }),
        ]))
      ])
    ]),
    trigger('bannerAnim', [
      transition(':enter', [
        animate('350ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0) rotate(-8deg)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.1) rotate(2deg)', opacity: 1, offset: 0.7 }),
          style({ transform: 'scale(1) rotate(0)',      opacity: 1, offset: 1 }),
        ]))
      ]),
      transition(':leave', [animate('200ms ease-in', style({ opacity: 0, transform: 'scale(0.8)' }))])
    ])
  ]
})
export class ShapesComponent implements OnInit {

  shapes = [
    { name: 'Circle',        image: '/assets/maths/shapes/circle.png',        emoji: '⭕', color: '#f03e3e' },
    { name: 'Rectangle',     image: '/assets/maths/shapes/rectangle.png',     emoji: '▬',  color: '#f76707' },
    { name: 'Square',        image: '/assets/maths/shapes/square.png',        emoji: '🟦', color: '#1c7ed6' },
    { name: 'Ellipse',       image: '/assets/maths/shapes/ellipse.png',       emoji: '🥚', color: '#2f9e44' },
    { name: 'Star',          image: '/assets/maths/shapes/favourite.png',     emoji: '⭐', color: '#f59f00' },
    { name: 'Heart',         image: '/assets/maths/shapes/heart.png',         emoji: '❤️', color: '#e64980' },
    { name: 'Oval',          image: '/assets/maths/shapes/oval.png',          emoji: '🏉', color: '#7048e8' },
    { name: 'Parallelogram', image: '/assets/maths/shapes/parallelogram.png', emoji: '💠', color: '#0ca678' },
    { name: 'Pentagon',      image: '/assets/maths/shapes/pentagon.png',      emoji: '⬠',  color: '#e67700' },
    { name: 'Rhombus',       image: '/assets/maths/shapes/rhombus.png',       emoji: '🔷', color: '#862e9c' },
    { name: 'Triangle',      image: '/assets/maths/shapes/triangle.png',      emoji: '🔺', color: '#c92a2a' },
  ];

  current       = 0;
  animTrigger   = 0;          // changing this value triggers @shapeAnim
  showCelebration = false;
  confettiPieces: any[] = [];
  bgBubbles:     any[] = [];
  progressDots   = Array(5);

  constructor(private location: Location) {}

  ngOnInit() {
    this.buildBubbles();
    this.speakName();
  }

  goBack() { this.location.back(); }

  get shape()    { return this.shapes[this.current]; }
  get total()    { return this.shapes.length; }
  get progress() { return Math.round(((this.current + 1) / this.total) * 100); }

  buildBubbles() {
    const cols = ['#ffd6e0','#c3fae8','#d0ebff','#fff3bf','#e5dbff','#ffecd2'];
    this.bgBubbles = Array.from({ length: 14 }, () => ({
      left:     `${Math.random() * 95}%`,
      size:     `${40 + Math.random() * 60}px`,
      color:    cols[Math.floor(Math.random() * cols.length)],
      duration: `${5 + Math.random() * 7}s`,
      delay:    `${Math.random() * 5}s`,
    }));
  }

  jumpTo(i: number) {
    this.current = i;
    this.animTrigger++;
    this.speakName();
  }

  navigate(dir: 1 | -1) {
    const next = this.current + dir;
    if (next < 0 || next >= this.total) return;
    this.current = next;
    this.animTrigger++;
    this.speakName();
    if (this.current === this.total - 1) {
      this.launchConfetti();
      this.showCelebration = true;
      setTimeout(() => (this.showCelebration = false), 2400);
    }
  }

  onShapeClick() {
    this.animTrigger++;
    this.speakName();
  }

  speakName() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(this.shape.name);
      u.rate = 0.8; u.pitch = 1.3;
      window.speechSynthesis.speak(u);
    }
  }

  launchConfetti() {
    const colors = ['#f03e3e','#f76707','#f59f00','#2f9e44','#1c7ed6','#7048e8','#e64980'];
    this.confettiPieces = Array.from({ length: 50 }, () => ({
      left:     `${Math.random() * 100}%`,
      color:    colors[Math.floor(Math.random() * colors.length)],
      delay:    `${Math.random() * 0.5}s`,
      duration: `${0.9 + Math.random() * 1.0}s`,
      size:     `${8 + Math.random() * 10}px`,
      round:    Math.random() > 0.5 ? '50%' : '3px',
    }));
  }
}
