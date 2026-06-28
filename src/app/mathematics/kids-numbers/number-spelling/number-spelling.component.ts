import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { numbers } from '../../../service/number';
import { alphabets } from '../../../service/alphabets';
import { alphabetSound } from '../../../service/alphabetSound';
import { count } from '../../../service/countSound';
import {
  trigger, transition, animate, keyframes, style
} from '@angular/animations';

@Component({
  selector: 'app-number-spelling',
  templateUrl: './number-spelling.component.html',
  styleUrls: ['./number-spelling.component.css'],
  animations: [
    trigger('numAnim', [
      transition('* => *', [
        animate('420ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'scale(0.5) rotate(-10deg)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.12) rotate(3deg)', opacity: 1, offset: 0.7 }),
          style({ transform: 'scale(1) rotate(0)',       opacity: 1, offset: 1 }),
        ]))
      ])
    ]),
    trigger('letterAnim', [
      transition(':enter', [
        animate('380ms cubic-bezier(.34,1.56,.64,1)', keyframes([
          style({ transform: 'translateY(30px) scale(0)', opacity: 0, offset: 0 }),
          style({ transform: 'translateY(-8px) scale(1.15)', opacity: 1, offset: 0.7 }),
          style({ transform: 'translateY(0) scale(1)',       opacity: 1, offset: 1 }),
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
export class NumberSpellingComponent implements OnInit {

  // ── Data ──────────────────────────────────────────────
  imagearr: any[]    = [];
  alphabetsArr: any[] = [];
  currentNumber  = 0;
  currentImage   = '';
  secondImage    = '';
  word           = '';
  wordAlpha: { link: string; letter: string }[] = [];

  // ── Word lists ────────────────────────────────────────
  single_digit  = ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine'];
  double_digit  = ['Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
  below_hundred = ['Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];

  // ── UI ────────────────────────────────────────────────
  bgBubbles:       any[]    = [];
  confettiPieces:  any[]    = [];
  showCelebration  = false;
  animTrigger      = 0;

  // ── Colors per digit ──────────────────────────────────
  tileColors = ['#f03e3e','#f76707','#f59f00','#2f9e44','#1c7ed6','#7048e8','#e64980','#0ca678','#e67700','#862e9c'];

  constructor(private location: Location) {}

  ngOnInit() {
    this.imagearr     = numbers;
    this.alphabetsArr = alphabets;
    this.buildBubbles();
    this.setNumber(0);
  }

  goBack() { this.location.back(); }

  get progress() { return Math.round((this.currentNumber / 100) * 100); }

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

  // ── Core: set number and rebuild everything ───────────
  setNumber(n: number) {
    this.currentNumber = n;
    this.animTrigger++;
    this.wordAlpha = [];

    // Images
    if (n < 10) {
      this.currentImage = this.imagearr[n];
      this.secondImage  = '';
    } else {
      const digits = n.toString().split('').map(Number);
      this.currentImage = this.imagearr[digits[0]];
      this.secondImage  = this.imagearr[digits[1]];
    }

    // Word
    if (n < 10)       { this.word = this.single_digit[n]; }
    else if (n < 20)  { this.word = this.double_digit[n - 10]; }
    else {
      const tens = Math.floor(n / 10);
      const rem  = n % 10;
      this.word = rem === 0
        ? this.below_hundred[tens - 2]
        : this.below_hundred[tens - 2] + this.single_digit[rem];
    }

    // Letter tiles
    const letters = this.word.split('');
    for (const ch of letters) {
      const match = this.alphabetsArr.find((a: any) => a.alpha === ch.toLowerCase());
      if (match) this.wordAlpha.push({ link: match.image, letter: ch.toUpperCase() });
    }

    // Play letter sequence after a short delay so UI has updated
    setTimeout(() => this.playLetterSequence(letters), 200);
  }

  navigate(dir: 1 | -1) {
    const next = this.currentNumber + dir;
    if (next < 0 || next > 100) return;
    this.setNumber(next);
    if (next > 0 && next % 10 === 0) { this.celebrate(); }
  }

  onNumberClick()  { this.speakWord(); }
  onLetterClick(i: number) {
    const ch = this.wordAlpha[i]?.letter?.toLowerCase();
    if (ch) this.playLetter(ch);
  }
  onSayIt() {
    // Play each letter sound in sequence, then speak the whole word
    const letters = this.word.split('');
    this.playLetterSequence(letters, () => {
      // After all letters, speak the full word
      setTimeout(() => this.speakWord(), 400);
    });
  }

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

  private speakWord() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(this.word);
      u.rate = 0.8; u.pitch = 1.2;
      window.speechSynthesis.speak(u);
    }
  }

  private playLetter(ch: string): boolean {
    if (!ch || ch === ' ') return false;
    const ss = alphabetSound.filter((a: any) => a.name === ch.toLowerCase());
    if (ss.length) {
      try {
        const audio = new Audio(ss[0].file);
        audio.load();
        audio.play().catch(() => {
          // Fallback to speech synthesis for this letter
          if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(ch);
            u.rate = 0.7; u.pitch = 1.3;
            window.speechSynthesis.speak(u);
          }
        });
        return true;
      } catch (e) {
        return false;
      }
    }
    // No audio file — use speech synthesis
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(ch);
      u.rate = 0.7; u.pitch = 1.3;
      window.speechSynthesis.speak(u);
    }
    return false;
  }

  private playLetterSequence(letters: string[], onDone?: () => void) {
    // Filter out spaces/empty
    const validLetters = letters.filter(c => c && c.trim().length > 0);
    validLetters.forEach((ch, i) => {
      setTimeout(() => {
        this.playLetter(ch.toLowerCase());
        if (i === validLetters.length - 1 && onDone) {
          setTimeout(onDone, 800);
        }
      }, i * 750);
    });
  }

  tileColor(i: number) { return this.tileColors[i % this.tileColors.length]; }
}
