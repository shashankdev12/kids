import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import {numbers} from '../../../service/number';
import {alphabets} from '../../../service/alphabets';
import {alphabetSound} from '../../../service/alphabetSound';
import {count} from '../../../service/countSound'

@Component({
  selector: 'app-number-spelling',
  templateUrl: './number-spelling.component.html',
  styleUrls: ['./number-spelling.component.css']
})
export class NumberSpellingComponent {
  public imagearr:any=[];
  public currentNumber =0;
  public currentImage ="";
  public secondImage ="";
  public single_digit = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
	public double_digit = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
	public below_hundred = ['Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
  public word = "";
  public alphabets:any =[]
  public wordAlpha:any=[]
  public showCelebration = false;
  ngOnInit()
  {
    this.imagearr=numbers
    this.alphabets=alphabets
    this.currentImage= this.imagearr[this.currentNumber];
    this.word  = this.single_digit[this.currentNumber]
    var digits = this.word.toString().split('');
    
    //console.log("this.wordAlpha",this.wordAlpha)
    this.currentImage= this.imagearr[this.currentNumber]
    this.playAudio();

    console.log(digits);
    for(let i=0;i<digits.length;i++)
    {


      let  j=4+i;
      let ii= j*45+'%';
      let data =this.alphabets.filter((val: { alpha: string; })=>val.alpha == digits[i].toLowerCase())
      let obj={style:ii,link:data[0].image}
      this.wordAlpha.push(obj);
    }
    console.log(digits.length);


    for (var i = 0; i <= digits.length; i++) {
      (function(index) {
        setTimeout(function() {
          console.log(index);
          let ss = alphabetSound.filter(a=>a.name == digits[index-1].toLowerCase());
          if(ss.length>0)
          {
            //console.log(ss);
            //console.log(ss[0].file)
            let audio2 = new Audio();
            audio2.src = ss[0].file;
            audio2.load();
            audio2.play();
          }

        }, index * 1000);
      })(i);
    }
    
    
  }


  next(num:number)
  {
    this.wordAlpha=[]
    this.currentNumber = this.currentNumber+1
    
    // Celebration for milestones
    if(this.currentNumber % 10 === 0) {
      this.celebrate();
    }
    
    if(this.currentNumber<10)
    {
      this.currentImage= this.imagearr[this.currentNumber]
      this.word  = this.single_digit[this.currentNumber] + ' '
    }else{
      var digits = this.currentNumber.toString().split('');
      var realDigits = digits.map(Number)
      
      this.currentImage= this.imagearr[realDigits[0]]
      this.secondImage= this.imagearr[realDigits[1]]

      if(this.currentNumber<20)
      {
        this.word  = this.double_digit[realDigits[1]] + ' '
      }
      else if(this.currentNumber<100)
      {
        let rem = this.currentNumber % 10
        if(rem == 0)
        {
      
          this.word  = this.below_hundred[(this.currentNumber - this.currentNumber % 10) / 10 - 2] + ' '  
        }else{
          this.word  = this.below_hundred[(this.currentNumber - this.currentNumber % 10) / 10 - 2]  + this.single_digit[rem]
        }  
      }



    }

    //this.word  = this.single_digit[this.currentNumber]

      var digits = this.word.toString().split('');
      console.log(digits);
      for(let i=0;i<digits.length-1;i++)
      {
        let  j=4+i;
        let ii= j*45+'%';
        
        let data =this.alphabets.filter((val: { alpha: string; })=>val.alpha == digits[i].toLowerCase())
        let obj={style:ii,link:data[0].image}
        this.wordAlpha.push(obj);
      }


      
      for (var i = 0; i <= digits.length-1; i++) {
        (function(index) {
          setTimeout(function() {
            let ss = alphabetSound.filter(a=>a.name == digits[index-1].toLowerCase());
            if(ss.length>0)
            {
              let audio2 = new Audio();
              audio2.src = ss[0].file;
              audio2.load();
              audio2.play();
            }
          }, index * 1000);

          if(i == digits.length-1){
            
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
        })(i);
      }
  }

  previous(_num:number)
  {
    this.wordAlpha=[]
    this.currentNumber = this.currentNumber-1
    if(this.currentNumber<10)
    {
      this.currentImage= this.imagearr[this.currentNumber]
    }else{
      var digits = this.currentNumber.toString().split('');
      var realDigits = digits.map(Number)

      this.currentImage= this.imagearr[realDigits[0]]
      this.secondImage= this.imagearr[realDigits[1]]
    }

      var digits = this.word.toString().split('');
      console.log(digits);
      for(let i=0;i<digits.length;i++)
      {
        let  j=3+i;
        let ii= j*35+'%';
        
        let data =this.alphabets.filter((val: { alpha: string; })=>val.alpha == digits[i].toLowerCase())
        let obj={style:ii,link:data[0].image}
        this.wordAlpha.push(obj);
      }
  }
  
  // getImage(num:number)
  // {

  //   return this.imagearr[this.currentNumber]
  // }

    getImage(num:number): Observable<string> {
      return this.imagearr[num]
    }


    playAudio(){
      let audio = new Audio();
      audio.src = "/assets/sounds/next.mp3";
      audio.load();
      audio.play();
    }


    spelling()
    {
      this.playWordSpelling();
    }

    celebrate() {
      this.showCelebration = true;
      this.playSuccessSound();
      setTimeout(() => {
        this.showCelebration = false;
      }, 2000);
    }

    playNumberSound() {
      let audio = new Audio();
      audio.src = "/assets/sounds/next.mp3";
      audio.load();
      audio.play();
    }

    playLetterSound(index: number) {
      if(this.wordAlpha[index]) {
        // Play the specific letter sound
        const letter = this.word.trim().charAt(index).toLowerCase();
        let ss = alphabetSound.filter(a => a.name == letter);
        if(ss.length > 0) {
          let audio = new Audio();
          audio.src = ss[0].file;
          audio.load();
          audio.play();
        }
      }
    }

    playWordSpelling() {
      // Get the word without trailing space
      const wordToSpell = this.word.trim();
      const letters = wordToSpell.split('');
      
      // Play each letter sound in sequence
      for (let i = 0; i < letters.length; i++) {
        setTimeout(() => {
          const letter = letters[i].toLowerCase();
          let ss = alphabetSound.filter(a => a.name == letter);
          if(ss.length > 0) {
            let audio = new Audio();
            audio.src = ss[0].file;
            audio.load();
            audio.play();
          }
        }, i * 800); // 800ms delay between each letter
      }
    }

    playSuccessSound() {
      let audio = new Audio();
      audio.src = "/assets/sounds/next.mp3";
      audio.load();
      audio.play();
    }

    onImageHover(event: any) {
      event.target.style.transform = 'scale(1.2) rotate(5deg)';
    }

    onImageLeave(event: any) {
      event.target.style.transform = 'scale(1) rotate(0deg)';
    }

    onLetterHover(event: any) {
      event.target.style.transform = 'translateY(-15px) scale(1.3)';
    }

    onLetterLeave(event: any) {
      event.target.style.transform = 'translateY(0) scale(1)';
    }
    
}
