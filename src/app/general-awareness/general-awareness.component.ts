import { Component, ViewChild, ElementRef, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-general-awareness',
  templateUrl: './general-awareness.component.html',
  styleUrls: ['./general-awareness.component.css'],
  animations: [
    trigger('cardAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class GeneralAwarenessComponent {
  @ViewChild('awarenessGrid') awarenessGrid!: ElementRef;
  
  // Interactive features
  public activeCard: number | null = null;
  public rippleEffect: number | null = null;
  public isMobile = false;
  public currentSlide = 0;
  
  constructor(private router: Router) {
    this.checkMobile();
  }
  
  @HostListener('window:resize')
  onResize() {
    this.checkMobile();
  }
  
  checkMobile() {
    this.isMobile = window.innerWidth <= 768;
  }
  
  navigateTo(route: string) {
    this.triggerRipple();
    setTimeout(() => {
      this.router.navigate([`/${route}`]);
    }, 300);
  }
  
  onCardHover(index: number) {
    this.activeCard = index;
  }
  
  onCardLeave() {
    this.activeCard = null;
  }
  
  triggerRipple() {
    if (this.activeCard !== null) {
      this.rippleEffect = this.activeCard;
      setTimeout(() => {
        this.rippleEffect = null;
      }, 600);
    }
  }
  
  @HostListener('window:scroll', ['$event'])
  onScroll() {
    if (this.isMobile && this.awarenessGrid) {
      const grid = this.awarenessGrid.nativeElement;
      const scrollLeft = grid.scrollLeft;
      const cardWidth = grid.offsetWidth * 0.85;
      this.currentSlide = Math.round(scrollLeft / cardWidth);
    }
  }
}
