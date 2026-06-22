import { Component } from '@angular/core';

@Component({
  selector: 'app-number-count-dashboard',
  templateUrl: './number-count-dashboard.component.html',
  styleUrls: ['./number-count-dashboard.component.css']
})
export class NumberCountDashboardComponent {
  cards = [
    { 
      title: 'Number Count', 
      route: '/number-count', 
      icon: '🔢', 
      color: 'success',
      description: 'Count with fun!'
    },
    { 
      title: 'Number Spelling', 
      route: '/number-spelling', 
      icon: '✏️', 
      color: 'warning',
      description: 'Learn to spell!'
    }
  ];

  onCardClick(card: any) {
    // Add click sound or animation feedback
    console.log('Card clicked:', card.title);
  }
}
