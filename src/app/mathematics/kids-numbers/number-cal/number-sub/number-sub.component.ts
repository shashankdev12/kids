import { Component } from '@angular/core';
import { ViewChild, ElementRef} from "@angular/core";
import { Observable } from 'rxjs';

@Component({
  selector: 'app-number-sub',
  templateUrl: './number-sub.component.html',
  styleUrls: ['./number-sub.component.css']
})
export class NumberSubComponent {
  public imagearr:any=[];
  public currentNumber =0;
  public currentImage ="";
  public secondImage ="";
  speech: any;
  public number1:any;
  public number2:any;
  public sum:any;
  public Image1=""
  public Image2=""
  public Image3=""
  public Image4=""
  constructor()
  {
    //this.speech = new Speech()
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
      //this.number1= Math.floor(Math.random() * 10);
      this.number2= Math.floor(Math.random() * 10);
      this.number1 = Math.floor(this.number2 + Math.random()*(10-this.number2));

      this.sum = this.number1-this.number2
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
    this.number2= Math.floor(Math.random() * 10);
    this.number1 = Math.floor(this.number2 + Math.random()*(10-this.number2));

    this.sum = this.number1-this.number2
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
    this.number2= Math.floor(Math.random() * 10);
    this.number1 = Math.floor(this.number2 + Math.random()*(10-this.number2));

    
      this.sum = this.number1-this.number2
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

