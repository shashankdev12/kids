import { Component, OnInit } from '@angular/core';
import { ViewChild, ElementRef} from "@angular/core";
import { SplashScreen } from '@capacitor/splash-screen';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  showSplash = true;
  
  constructor() {}

  ngOnInit() {
    // Hide native splash screen (for Capacitor apps)
    SplashScreen.hide().catch(() => {
      // Ignore error if not running in native context
    });

    // Show web splash screen for 2.5 seconds
    setTimeout(() => {
      this.showSplash = false;
    }, 2500);
  }
}
