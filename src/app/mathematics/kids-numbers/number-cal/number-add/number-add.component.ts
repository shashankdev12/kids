import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import {
  trigger, style, animate, transition, keyframes
} from '@angular/animations';

@Component({
  selector: 'app-number-add',
  templateUrl: './number-add.component.html',
  styleUrls: ['./number-add.component.css'],
  animations: [
    trigger('cardSlide', [
      transition('* => in', [
        animate('420ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'translateY(60px) scale(0.85)', opacity: 0, offset: 0 }),
          style({ transform: 'translateY(-10px) scale(1.04)', opacity: 1, offset: 0.75 }),
          style({ transform: 'translateY(0) scale(1)', opacity: 1, offset: 1 }),
        ]))
      ])
    ]),
    trigger('bannerAnim', [
      transition(':enter', [
        animate('350ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0) rotate(-8deg)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.1) rotate(2deg)', opacity: 1, offset: 0.7 }),
          style({ transform: 'scale(1) rotate(0deg)', opacity: 1, offset: 1 }),
        ]))
      ]),
      transition(':leave', [animate('200ms ease-in', style({ opacity: 0, transform: 'scale(0.8)' }))])
    ]),
    trigger('shakeBanner', [
      transition(':enter', [
        animate('500ms', keyframes([
          style({ transform: 'translateX(0)',    offset: 0 }),
          style({ transform: 'translateX(-12px)', offset: 0.2 }),
          style({ transform: 'translateX(12px)',  offset: 0.4 }),
          style({ transform: 'translateX(-8px)', offset: 0.6 }),
          style({ transform: 'translateX(8px)',  offset: 0.8 }),
          style({ transform: 'translateX(0)',    offset: 1 }),
        ]))
      ]),
      transition(':leave', [animate('200ms ease-in', style({ opacity: 0 }))])
    ]),
    trigger('streakPop', [
      transition(':enter', [
        animate('300ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.2)', opacity: 1, offset: 0.7 }),
          style({ transform: 'scale(1)', opacity: 1, offset: 1 }),
        ]))
      ])
    ]),
    trigger('nextBtnAnim', [
      transition(':enter', [
        animate('300ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.1)', opacity: 1, offset: 0.7 }),
          style({ transform: 'scale(1)', opacity: 1, offset: 1 }),
        ]))
      ])
    ])
  ]
})
export class NumberAddComponent implements OnInit {

  number1 = 0;
  number2 = 0;
  sum = 0;
  choices: number[] = [];
  selectedAnswer: number | null = null;
  isCorrect: boolean | null = null;
  showCelebration = false;
  showWrong = false;
  score = 0;
  streak = 0;
  level = 1;
  cardState = 'in';

  colors = ['#f03e3e', '#f76707', '#f59f00', '#2f9e44', '#1c7ed6', '#7048e8', '#e64980', '#0ca678'];
  choiceColors = ['#f03e3e', '#1c7ed6', '#f59f00'];

  confettiPieces: any[] = [];
  bgBubbles: any[] = [];
  progressDots = Array(5);

  constructor(private location: Location) {}

  ngOnInit() {
    this.buildBubbles();
    this.newQuestion();
  }

  goBack() {
    this.location.back();
  }

  buildBubbles() {
    const cols = ['#ffd6e0', '#c3fae8', '#d0ebff', '#fff3bf', '#e5dbff', '#ffecd2'];
    this.bgBubbles = Array.from({ length: 14 }, () => ({
      left: `${Math.random() * 95}%`,
      size: `${40 + Math.random() * 60}px`,
      color: cols[Math.floor(Math.random() * cols.length)],
      duration: `${5 + Math.random() * 7}s`,
      delay: `${Math.random() * 5}s`,
    }));
  }

  newQuestion() {
    const max = this.level < 3 ? 9 : 12;
    this.number1 = Math.floor(Math.random() * (max + 1));
    this.number2 = Math.floor(Math.random() * (max + 1));
    this.sum = this.number1 + this.number2;
    this.choices = this.generateChoices(this.sum);
    this.selectedAnswer = null;
    this.isCorrect = null;
    this.showCelebration = false;
    this.showWrong = false;
    this.cardState = 'out';
    setTimeout(() => (this.cardState = 'in'), 20);
  }

  generateChoices(correct: number): number[] {
    const set = new Set<number>([correct]);
    let tries = 0;
    while (set.size < 3 && tries < 50) {
      const delta = Math.floor(Math.random() * 4) + 1;
      const wrong = correct + (Math.random() < 0.5 ? delta : -delta);
      if (wrong >= 0 && wrong <= 18) set.add(wrong);
      tries++;
    }
    return [...set].sort(() => Math.random() - 0.5);
  }

  choose(answer: number) {
    if (this.selectedAnswer !== null) return;
    this.selectedAnswer = answer;
    this.isCorrect = answer === this.sum;

    if (this.isCorrect) {
      this.score++;
      this.streak++;
      if (this.score % 5 === 0) this.level = Math.min(this.level + 1, 5);
      this.launchConfetti();
      this.showCelebration = true;
      setTimeout(() => (this.showCelebration = false), 2200);
    } else {
      this.streak = 0;
      this.showWrong = true;
      setTimeout(() => (this.showWrong = false), 2000);
    }
  }

  launchConfetti() {
    const colors = ['#f03e3e', '#f76707', '#f59f00', '#2f9e44', '#1c7ed6', '#7048e8', '#e64980'];
    this.confettiPieces = Array.from({ length: 45 }, () => ({
      left: `${Math.random() * 100}%`,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: `${Math.random() * 0.6}s`,
      duration: `${0.9 + Math.random() * 1.0}s`,
      size: `${8 + Math.random() * 10}px`,
      round: Math.random() > 0.5 ? '50%' : '2px',
    }));
  }

  next() { this.newQuestion(); }
}
