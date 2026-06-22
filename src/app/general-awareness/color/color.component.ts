import { Component } from '@angular/core';
import { ViewChild, ElementRef} from "@angular/core";
import { Observable } from 'rxjs';

@Component({
  selector: 'app-color',
  templateUrl: './color.component.html',
  styleUrls: ['./color.component.css']
})
export class ColorComponent {

  public imagearr:any=[];
  public currentNumber =0;
  public currentImage ="";
  public secondImage ="";
  speech: any;
  constructor()
  {
    //this.speech = new Speech()
  }
  ngOnInit()
  {
    this.imagearr=[
                  "/assets/color/black.png",
                  "/assets/color/red.png"
                 ]
      this.currentImage= this.imagearr[this.currentNumber]
  }


  next(num:number)
  {
    this.currentNumber = this.currentNumber+1
    if(this.currentNumber<10)
    {
      this.currentImage= this.imagearr[this.currentNumber]
    }else{
      var digits = this.currentNumber.toString().split('');
      var realDigits = digits.map(Number)
      console.log("num",num)
      console.log(realDigits)
      this.currentImage= this.imagearr[realDigits[0]]
      this.secondImage= this.imagearr[realDigits[1]]
    }
    //alert(this.currentNumber)
  }

  previous(num:number)
  {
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

