import { Component, ViewChild, ElementRef, HostListener } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  animations: [
    trigger('cardAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ]),
    trigger('cardFlip', [
      state('front', style({ transform: 'rotateY(0deg)' })),
      state('back', style({ transform: 'rotateY(180deg)' })),
      transition('front <=> back', animate('600ms ease-in-out'))
    ]),
    trigger('particleAnimation', [
      transition(':enter', [
        animate('800ms ease-out', keyframes([
          style({ opacity: 1, transform: 'translate(0, 0) scale(1)', offset: 0 }),
          style({ opacity: 0.8, transform: 'translate(var(--tx), var(--ty)) scale(0.5)', offset: 0.7 }),
          style({ opacity: 0, transform: 'translate(var(--tx), var(--ty)) scale(0)', offset: 1 })
        ]))
      ])
    ])
  ]
})
export class DashboardComponent {
  @ViewChild('dashboardGrid') dashboardGrid!: ElementRef;
  
  public imagearr: any = [];
  public currentNumber = 0;
  public currentImage = "";
  public secondImage = "";
  speech: any;
  public number1: any;
  public number2: any;
  public sum: any;
  public Image1 = "";
  public Image2 = "";
  public Image3 = "";
  public Image4 = "";
  
  // Interactive features
  public activeCard: number | null = null;
  public rippleEffect: number | null = null;
  public isMobile = false;
  public currentSlide = 0;
  public flippedCards: Set<number> = new Set();
  public particles: Array<{id: number, x: number, y: number, color: string}> = [];
  public cardProgress: {[key: number]: number} = {};
  public hoveredCard: number | null = null;
  public touchStartX = 0;
  public touchStartY = 0;
  public longPressTimer: any;
  
  // Card metadata for enhanced interactivity
  public cardData = [
    { 
      title: 'ENGLISH', 
      subtitle: 'Learn & Practice',
      description: 'Master reading, writing, and vocabulary',
      route: 'english',
      color: '#e74c3c',
      icon: '📚'
    },
    { 
      title: 'MATHS', 
      subtitle: 'Numbers & Fun',
      description: 'Explore numbers, shapes, and problem solving',
      route: 'mathematics',
      color: '#3498db',
      icon: '🔢'
    },
    { 
      title: 'GENERAL AWARENESS', 
      subtitle: 'Explore the World',
      description: 'Discover cultures, geography, and current events',
      route: 'awareness',
      color: '#e91e63',
      icon: '🌍'
    },
    { 
      title: 'GENERAL SCIENCE', 
      subtitle: 'Discover & Learn',
      description: 'Uncover the wonders of science and nature',
      route: 'science',
      color: '#f39c12',
      icon: '🔬'
    },
    { 
      title: 'RHYMES & STORIES', 
      subtitle: 'Read & Enjoy',
      description: 'Enjoy magical tales and fun rhymes',
      route: 'stories',
      color: '#27ae60',
      icon: '📖'
    },
    { 
      title: 'COLOR', 
      subtitle: 'Paint & Create',
      description: 'Express creativity through art and colors',
      route: 'color',
      color: '#e67e22',
      icon: '🎨'
    }
  ];
  
  constructor(private router: Router) {
    this.checkMobile();
    this.loadProgress();
  }
  
  @HostListener('window:resize')
  onResize() {
    this.checkMobile();
  }
  
  checkMobile() {
    this.isMobile = window.innerWidth <= 768;
  }
  
  navigateTo(route: string, event?: MouseEvent) {
    if (event) {
      this.createParticles(event);
    }
    this.triggerRipple();
    this.playClickSound();
    
    setTimeout(() => {
      if (route === 'mathematics') {
        this.router.navigate(['/mathematics']);
      }
      console.log('Navigating to:', route);
    }, 300);
  }
  
  onCardHover(index: number) {
    this.activeCard = index;
    this.hoveredCard = index;
    this.playHoverSound();
  }
  
  onCardLeave() {
    this.activeCard = null;
    this.hoveredCard = null;
  }
  
  triggerRipple() {
    if (this.activeCard !== null) {
      this.rippleEffect = this.activeCard;
      setTimeout(() => {
        this.rippleEffect = null;
      }, 600);
    }
  }
  
  toggleCardFlip(index: number, event: Event) {
    event.stopPropagation();
    if (this.flippedCards.has(index)) {
      this.flippedCards.delete(index);
    } else {
      this.flippedCards.add(index);
    }
  }
  
  isCardFlipped(index: number): boolean {
    return this.flippedCards.has(index);
  }
  
  createParticles(event: MouseEvent) {
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const colors = ['#FFD700', '#FF69B4', '#00CED1', '#FF6347', '#32CD32'];
    
    for (let i = 0; i < 12; i++) {
      const particle = {
        id: Date.now() + i,
        x: x,
        y: y,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
      this.particles.push(particle);
      
      setTimeout(() => {
        this.particles = this.particles.filter(p => p.id !== particle.id);
      }, 800);
    }
  }
  
  onTouchStart(event: TouchEvent, index: number) {
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
    
    // Long press to flip card
    this.longPressTimer = setTimeout(() => {
      this.toggleCardFlip(index, event);
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    }, 500);
  }
  
  onTouchEnd() {
    if (this.longPressTimer) {
      clearTimeout(this.longPressTimer);
    }
  }
  
  onTouchMove(event: TouchEvent) {
    const deltaX = Math.abs(event.touches[0].clientX - this.touchStartX);
    const deltaY = Math.abs(event.touches[0].clientY - this.touchStartY);
    
    // Cancel long press if user is scrolling
    if (deltaX > 10 || deltaY > 10) {
      if (this.longPressTimer) {
        clearTimeout(this.longPressTimer);
      }
    }
  }
  
  playHoverSound() {
    // Optional: Add subtle hover sound
    // const audio = new Audio('/assets/sounds/hover.mp3');
    // audio.volume = 0.2;
    // audio.play().catch(() => {});
  }
  
  playClickSound() {
    // Optional: Add click sound
    // const audio = new Audio('/assets/sounds/click.mp3');
    // audio.volume = 0.3;
    // audio.play().catch(() => {});
  }
  
  loadProgress() {
    const saved = localStorage.getItem('cardProgress');
    if (saved) {
      this.cardProgress = JSON.parse(saved);
    }
  }
  
  saveProgress(index: number, progress: number) {
    this.cardProgress[index] = progress;
    localStorage.setItem('cardProgress', JSON.stringify(this.cardProgress));
  }
  
  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (this.hoveredCard !== null) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.navigateTo(this.cardData[this.hoveredCard].route);
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        this.toggleCardFlip(this.hoveredCard, event);
      }
    }
    
    // Arrow key navigation
    if (event.key === 'ArrowRight' && this.hoveredCard !== null && this.hoveredCard < this.cardData.length - 1) {
      this.hoveredCard++;
      this.activeCard = this.hoveredCard;
    } else if (event.key === 'ArrowLeft' && this.hoveredCard !== null && this.hoveredCard > 0) {
      this.hoveredCard--;
      this.activeCard = this.hoveredCard;
    }
  }
  
  @HostListener('window:scroll', ['$event'])
  onScroll() {
    if (this.isMobile && this.dashboardGrid) {
      const grid = this.dashboardGrid.nativeElement;
      const scrollLeft = grid.scrollLeft;
      const cardWidth = grid.offsetWidth * 0.85;
      this.currentSlide = Math.round(scrollLeft / cardWidth);
    }
  }
  ngOnInit()
  {
    this.imagearr=[
                  "/assets/maths/numberCount/0.png",
                  "/assets/maths/numberCount/1.png"
                  ,"/assets/maths/numberCount/2.png",
                  "/assets/maths/numberCount/3.png",
                  "/assets/maths/numberCount/4.png",
                  "/assets/maths/numberCount/5.png",
                  "/assets/maths/numberCount/6.png",
                  "/assets/maths/numberCount/7.png",
                  "/assets/maths/numberCount/8.png",
                  "/assets/maths/numberCount/9.png"]
      this.currentImage= this.imagearr[this.currentNumber]
      this.number1= Math.floor(Math.random() * 10);
      this.number2= Math.floor(Math.random() * 10);
      this.sum = this.number1+this.number2
      console.log("=====",this.number1)
      console.log("=====",this.number2)
      console.log("=====",this.sum)

      this.Image1= this.imagearr[this.number1]
      this.Image2= this.imagearr[this.number2]
      if(this.sum <10)
      {
        this.Image3= this.imagearr[this.sum]
      }else{
        var digits = this.sum.toString().split('');
        var realDigits = digits.map(Number)
        
        this.Image3= this.imagearr[realDigits[0]]
        this.Image4= this.imagearr[realDigits[1]]
      }


  }


  next(num:number)
  {
    this.currentImage= this.imagearr[this.currentNumber]
    this.number1= Math.floor(Math.random() * 10);
    this.number2= Math.floor(Math.random() * 10);
    this.sum = this.number1+this.number2
    console.log("=====",this.number1)
    console.log("=====",this.number2)
    console.log("=====",this.sum)

     
      this.Image1= this.imagearr[this.number1]
    
    
      this.Image2= this.imagearr[this.number2]
   
    
    
    if(this.sum <10)
    {
       
        this.Image3= this.imagearr[this.sum]
      
      
    }else{
      var digits = this.sum.toString().split('');
      var realDigits = digits.map(Number)
      
       
        this.Image3= this.imagearr[realDigits[0]]
        this.Image4= this.imagearr[realDigits[1]]
      
      
    }
  }

  previous(num:number)
  {
    this.currentNumber = this.currentNumber-1
    this.currentImage= this.imagearr[this.currentNumber]
      this.number1= Math.floor(Math.random() * 10);
      this.number2= Math.floor(Math.random() * 10);
      this.sum = this.number1+this.number2
      console.log("=====",this.number1)
      console.log("=====",this.number2)
      console.log("=====",this.sum)

      this.Image1= this.imagearr[this.number1]
      this.Image2= this.imagearr[this.number2]
      if(this.sum <10)
      {
        this.Image3= this.imagearr[this.sum]
      }else{
        var digits = this.sum.toString().split('');
        var realDigits = digits.map(Number)
        
        this.Image3= this.imagearr[realDigits[0]]
        this.Image4= this.imagearr[realDigits[1]]
      }
    //alert(this.currentNumber)
  }
  
  // getImage(num:number)
  // {

  //   return this.imagearr[this.currentNumber]
  // }

    getImage(num:number): Observable<string> {
      return this.imagearr[num]
    }

 }


