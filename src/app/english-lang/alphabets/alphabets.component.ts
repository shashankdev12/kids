import { Component, OnInit } from '@angular/core';
import { ViewChild, ElementRef} from "@angular/core";
import { Observable } from 'rxjs';
import { leftVal} from '../leftV';
import { rightVal} from '../rightV'

@Component({
  selector: 'app-alphabets',
  templateUrl: './alphabets.component.html',
  styleUrls: ['./alphabets.component.css']
})
export class AlphabetsComponent {
  public imagearr:any=[];
  public imagearrPic:any=[];
  public currentNumber =0;
  public currentImage ="";
  public secondImage ="";
  public leftVPic=""
  public rightVPic=""
  speech: any;
  constructor()
  {
    //this.speech = new Speech()
  }
  ngOnInit()
  {
    this.imagearr=[
                  "/assets/english/letter-a.png",
                  "/assets/english/letter-b.png",
                  "/assets/english/letter-c.png",
                  "/assets/english/letter-d.png",
                  "/assets/english/letter-e.png",
                  "/assets/english/letter-f.png",
                  "/assets/english/letter-g.png",
                  "/assets/english/letter-h.png",
                  "/assets/english/letter-i.png",
                  "/assets/english/letter-j.png",
                  "/assets/english/letter-k.png",
                  "/assets/english/letter-l.png",
                  "/assets/english/letter-m.png",
                  "/assets/english/letter-n.png",
                  "/assets/english/letter-o.png",
                  "/assets/english/letter-p.png",
                  "/assets/english/letter-q.png",
                  "/assets/english/letter-r.png",
                  "/assets/english/letter-s.png",
                  "/assets/english/letter-t.png",
                  "/assets/english/letter-u.png",
                  "/assets/english/letter-v.png",
                  "/assets/english/letter-w.png",
                  "/assets/english/letter-x.png",
                  "/assets/english/letter-y.png",
                  "/assets/english/letter-z.png",
                  ]
      //console.log(leftVal)            
      this.leftVPic =    leftVal[this.currentNumber] 
      this.rightVPic =    rightVal[this.currentNumber]        
      this.currentImage= this.imagearr[this.currentNumber]
  }


  next(num:number)
  {
    this.currentNumber = this.currentNumber+1
    
    this.currentImage= this.imagearr[this.currentNumber]
    this.leftVPic =    leftVal[this.currentNumber] 
    this.rightVPic =    rightVal[this.currentNumber]
    //alert(this.currentNumber)
  }

  previous(num:number)
  {
    this.currentNumber = this.currentNumber-1
    
      this.currentImage= this.imagearr[this.currentNumber];
      this.leftVPic =    leftVal[this.currentNumber]; 
      this.rightVPic =    rightVal[this.currentNumber];
    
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
