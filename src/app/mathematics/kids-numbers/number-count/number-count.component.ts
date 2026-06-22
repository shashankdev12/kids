import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import {count} from '../../../service/countSound'

@Component({
  selector: 'app-number-count',
  templateUrl: './number-count.component.html',
  styleUrls: ['./number-count.component.css']
})
export class NumberCountComponent {
  public imagearr:any=[];
  public currentNumber =0;
  public currentImage ="";
  public secondImage ="";
  public showCelebration = false;
  public animateNumber = false;
  speech: any;
  speechData: any;
  html = '';
  result = '';

  constructor()
  {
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
      let audio = new Audio();
      audio.src = count[this.currentNumber];
      audio.load();
      audio.play();
  }


  playAudio(){
    let audio = new Audio();
    audio.src = "/assets/sounds/next.mp3";
    audio.load();
    audio.play();
  }


  next(num:number)
  {
    this.animateNumber = true;
    setTimeout(() => this.animateNumber = false, 600);
    
    // Show celebration at milestones
    if ((this.currentNumber + 1) % 10 === 0 && this.currentNumber < 100) {
      this.showCelebration = true;
      setTimeout(() => this.showCelebration = false, 2000);
    }
    
    let audio = new Audio();
    this.currentNumber = this.currentNumber+1
    if(this.currentNumber<10)
    {
      this.currentImage= this.imagearr[this.currentNumber];
      //audio.src = "/assets/sounds/maths/one.mp3";
      console.log(count[this.currentNumber]);
      audio.src = count[this.currentNumber];
      audio.load();
      audio.play();
      //alert(count[this.currentNumber]);

    }else{
      var digits = this.currentNumber.toString().split('');
      var realDigits = digits.map(Number)
      
      this.currentImage= this.imagearr[realDigits[0]]
      this.secondImage= this.imagearr[realDigits[1]]
      if(num+1>=10  && num+1<21)
      {
        let audio = new Audio();
        audio.src = count[num+1];
        audio.load();
        audio.play();
      }
      else if(num+1 > 20)
      {
        //console.log(realDigits[0]*10)
        //alert(count[realDigits[0]*10);
        let audio1 = new Audio();
        audio1.src = count[realDigits[0]*10];
        audio1.load();
        audio1.play();

        if(num+1 <50)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },450)
        }
        else if(num+1 >50 &&  num+1 <60)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },600)
        }else if(num+1 >60 &&  num+1 <70)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },700)
        }
        else if(num+1 >70 &&  num+1 < 80)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },700)
        }
        else if(num+1 >80 &&  num+1<90)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },700)
        }
        else if(num+1 >90 &&  num+1<100)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },700)
        }
        
      }
      
      
    }
    
    //alert(this.currentNumber)
  }

  previous(num:number)
  {
    this.animateNumber = true;
    setTimeout(() => this.animateNumber = false, 600);
    
    this.currentNumber = this.currentNumber-1
    if(this.currentNumber<10)
    {
      let audio = new Audio();
      this.currentImage= this.imagearr[this.currentNumber]
      audio.src = count[this.currentNumber];
      audio.load();
      audio.play();
    }else{
      var digits = this.currentNumber.toString().split('');
      var realDigits = digits.map(Number)
      
      this.currentImage= this.imagearr[realDigits[0]]
      this.secondImage= this.imagearr[realDigits[1]]
      if(num+1>=10  && num+1<21)
      {
        let audio = new Audio();
        audio.src = count[num+1];
        audio.load();
        audio.play();
      }
      else if(num+1 > 20)
      {
        //console.log(realDigits[0]*10)
        //alert(count[realDigits[0]*10);
        let audio1 = new Audio();
        audio1.src = count[realDigits[0]*10];
        audio1.load();
        audio1.play();

        if(num+1 <50)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },450)
        }
        else if(num+1 >50 &&  num+1 <60)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },600)
        }else if(num+1 >60 &&  num+1 <70)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },700)
        }
        else if(num+1 >70 &&  num+1 < 80)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },700)
        }
        else if(num+1 >80 &&  num+1<90)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },700)
        }
        else if(num+1 >90 &&  num+1<100)
        {
          setTimeout(function(){
            let audio2 = new Audio();
          audio2.src = count[realDigits[1]];
          audio2.load();
          audio2.play();
          },700)
        }
        
      }
      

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


  
    // setLanguage(i){
    //   console.log(i);
    //   console.log(this.speechData.voices[i].lang + this.speechData.voices[i].name);
    //   this.speech.setLanguage(this.speechData.voices[i].lang);
    //   this.speech.setVoice(this.speechData.voices[i].name);
    // }
  

 }
