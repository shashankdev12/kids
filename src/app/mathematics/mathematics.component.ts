import { Component } from '@angular/core';

@Component({
  selector: 'app-mathematics',
  templateUrl: './mathematics.component.html',
  styleUrls: ['./mathematics.component.css']
})
export class MathematicsComponent {
  showParticles = false;
  particles: Array<{x: number, y: number, emoji: string}> = [];
  private audioContext: AudioContext | null = null;

  playSound(): void {
    // Create a fun beep sound for kids
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
    
    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.1);
  }

  onCardClick(cardName: string, event: MouseEvent): void {
    console.log(`Navigating to: ${cardName}`);
    this.createCelebration(event);
  }

  createCelebration(event: MouseEvent): void {
    const emojis = ['🎉', '⭐', '🌟', '✨', '🎈', '🎊', '💫', '🌈'];
    this.particles = [];
    
    for (let i = 0; i < 15; i++) {
      this.particles.push({
        x: event.clientX + (Math.random() - 0.5) * 100,
        y: event.clientY + (Math.random() - 0.5) * 100,
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      });
    }
    
    this.showParticles = true;
    
    setTimeout(() => {
      this.showParticles = false;
    }, 1000);
  }
}
