import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { count } from '../../../service/countSound';
import {
  trigger, transition, animate, keyframes, style
} from '@angular/animations';

@Component({
  selector: 'app-number-count',
  templateUrl: './number-count.component.html',
  styleUrls: ['./number-count.component.css'],
  animations: [
    trigger('numAnim', [
      transition('* => *', [
        animate('440ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0.4) rotate(-12deg)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.12) rotate(4deg)',  opacity: 1, offset: 0.7 }),
          style({ transform: 'scale(1) rotate(0)',        opacity: 1, offset: 1 }),
        ]))
      ])
    ]),
    trigger('dotAnim', [
      transition(':enter', [
        animate('320ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.3)', opacity: 1, offset: 0.6 }),
          style({ transform: 'scale(1)',   opacity: 1, offset: 1 }),
        ]))
      ])
    ]),
    trigger('bannerAnim', [
      transition(':enter', [
        animate('350ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0) rotate(-8deg)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.1)',              opacity: 1, offset: 0.7 }),
          style({ transform: 'scale(1) rotate(0)',      opacity: 1, offset: 1 }),
        ]))
      ]),
      transition(':leave', [animate('180ms ease-in', style({ opacity: 0, transform: 'scale(0.8)' }))])
    ])
  ]
})
export class NumberCountComponent implements OnInit {

  imagearr: string[] = [];
  currentNumber  = 0;
  currentImage   = '';
  secondImage    = '';
  animTrigger    = 0;

  showCelebration = false;
  confettiPieces: any[] = [];
  bgBubbles:      any[] = [];

  // Dot colors for counting visualization
  dotColors = ['#f03e3e','#f76707','#f59f00','#2f9e44','#1c7ed6','#7048e8','#e64980','#0ca678','#e67700','#862e9c'];

  constructor(private location: Location) {}

  ngOnInit() {
    this.imagearr = Array.from({ length: 10 }, (_, i) =>
      `/assets/maths/numberCount/${i}.png`
    );
    this.buildBubbles();
    this.setNumber(0);
  }

  goBack() { this.location.back(); }

  get progress() { return Math.round((this.currentNumber / 100) * 100); }

  // Array of length = currentNumber for counting dots
  get countingDots() { return Array.from({ length: Math.min(this.currentNumber, 20) }); }
  get showDots()     { return this.currentNumber <= 20; }
  get dotColor()     { return this.dotColors[this.currentNumber % this.dotColors.length]; }

  buildBubbles() {
    const cols = ['#ffd6e0','#c3fae8','#d0ebff','#fff3bf','#e5dbff','#ffecd2'];
    this.bgBubbles = Array.from({ length: 12 }, () => ({
      left:     `${Math.random() * 95}%`,
      size:     `${40 + Math.random() * 55}px`,
      color:    cols[Math.floor(Math.random() * cols.length)],
      duration: `${5 + Math.random() * 7}s`,
      delay:    `${Math.random() * 5}s`,
    }));
  }

  setNumber(n: number) {
    this.currentNumber = n;
    this.animTrigger++;

    if (n < 10) {
      this.currentImage = this.imagearr[n];
      this.secondImage  = '';
    } else {
      const digits = n.toString().split('').map(Number);
      this.currentImage = this.imagearr[digits[0]];
      this.secondImage  = this.imagearr[digits[1]];
    }

    this.playCountSound(n);
  }

  navigate(dir: 1 | -1) {
    const next = this.currentNumber + dir;
    if (next < 0 || next > 100) return;
    this.setNumber(next);
    if (next > 0 && next % 10 === 0) { this.celebrate(); }
  }

  onNumberClick() { this.playCountSound(this.currentNumber); }

  celebrate() {
    this.launchConfetti();
    this.showCelebration = true;
    setTimeout(() => (this.showCelebration = false), 2400);
  }

  launchConfetti() {
    const colors = ['#f03e3e','#f76707','#f59f00','#2f9e44','#1c7ed6','#7048e8','#e64980'];
    this.confettiPieces = Array.from({ length: 50 }, () => ({
      left:     `${Math.random() * 100}%`,
      color:    colors[Math.floor(Math.random() * colors.length)],
      delay:    `${Math.random() * 0.5}s`,
      duration: `${0.9 + Math.random() * 1}s`,
      size:     `${8 + Math.random() * 10}px`,
      round:    Math.random() > 0.5 ? '50%' : '3px',
    }));
  }

  private playCountSound(n: number) {
    if (n < 21) {
      this.playAudio(count[n]);
      return;
    }
    const digits = n.toString().split('').map(Number);
    this.playAudio(count[digits[0] * 10]);
    if (digits[1] > 0) {
      setTimeout(() => this.playAudio(count[digits[1]]), 600);
    }
  }

  private playAudio(src: string) {
    if (!src) return;
    const a = new Audio(src);
    a.load();
    a.play().catch(() => {});
  }
}
