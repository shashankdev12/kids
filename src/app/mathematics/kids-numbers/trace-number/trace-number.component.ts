import { Component, OnInit } from '@angular/core';
import { ViewChild, ElementRef} from "@angular/core";
//export p5 from 'p5';
import * as p5 from 'p5';



@Component({
  selector: 'app-trace-number',
  templateUrl: './trace-number.component.html',
  styleUrls: ['./trace-number.component.css']
})
export class TraceNumberComponent {
  canvas: any;
  sw = 2;
  public c: string[]=[];
  strokeColor = 0;
  public imagearr:any=["/assets/maths/numberCount/0.png",
  "/assets/maths/numberCount/1.png"
  ,"/assets/maths/numberCount/2.png",
  "/assets/maths/numberCount/3.png",
  "/assets/maths/numberCount/4.png",
  "/assets/maths/numberCount/5.png",
  "/assets/maths/numberCount/6.png",
  "/assets/maths/numberCount/7.png",
  "/assets/maths/numberCount/8.png",
  "/assets/maths/numberCount/9.png"];
  public currentNumber =0;
  public currentImage ="";
  public ii =0;
  public secondImage ="";
  //@ViewChild("myCanvas") myCanvas: ElementRef;
   image = new Image();
   maskImage = new Image();
  pg:any
  constructor() {}

  ngOnInit() {
    //localStorage.setItem('numberV', "0");
    this.image.src = "https://picsum.photos/200/600";
    let pg;
    let canvas2: { parent: (arg0: string) => void; fill: (arg0: number, arg1: number, arg2: number) => void; ellipse: (arg0: any, arg1: any, arg2: number, arg3: number) => void; };
    const sketch = (s: {
      [x: string]: any; setup: () => void; createCanvas: (arg0: number, arg1: number) => any; windowWidth: number; windowHeight: number; background: (arg0: number) => void; strokeWeight: (arg0: number) => void; color: (arg0: number, arg1: number, arg2: number) => any; rect: (arg0: number, arg1: number, arg2: any, arg3: any) => void; width: any; height: any; stroke: (arg0: any) => void; draw: () => void;isTouchDevice: any; mouseIsPressed: any; mouseButton: any; LEFT: any; line: (arg0: any, arg1: any, arg2: any, arg3: any) => void; mouseX: any; mouseY: any; pmouseX: any; pmouseY: any; CENTER: any; mousePressed: () => void;touchStarted:()=>void;mouseReleased: () => void; keyPressed: () => void; key: string; 
}) => {
      s.setup = () => {
        
        
        let uiu = JSON.parse(localStorage.getItem('numberV') ||  '{}');
        //console.log("uuuuu",uu)
        canvas2 = s.createCanvas(s.windowWidth, s.windowHeight-10);
        this.pg = s['createGraphics'](s.windowWidth, s.windowHeight);
        this.image = s['loadImage'](uiu.image,20,40,100,100);
        canvas2.parent('sketch-holder');
        this.c[0] = s.color(150, 220, 555);
      };

      s.draw = () => {
        
        s['image'](this.image, s.windowWidth/2.2, s.windowHeight/3.2,150,200);
        //s['image'](this.pg, 10, 10);
        s['image'](this.pg, 10, 10);
            this.pg.strokeWeight(this.sw+10);
            this.pg.stroke(this.c[this.strokeColor]);
            this.pg.line(s.mouseX, s.mouseY, s.pmouseX, s.pmouseY);
      };


      s.touchStarted = ()=>{
        //alert(1)
        this.pg.strokeWeight(this.sw+10);
            this.pg.stroke(this.c[this.strokeColor]);
            //this.pg.stroke('rgba(255,0,0)');
            this.pg.line(s.mouseX, s.mouseY, s.pmouseX, s.pmouseY);
      }

      s.mousePressed = ()=>{
        let ss = 'MULTIPLY'
        console.log(this.pg)
        this.pg.fill(255,0,0,63);
        
        this.pg.blend = ss ;
        
      }

      s.mouseReleased = () => {
        console.log(s);
        // modulo math forces the color to swap through the array provided
        this.pg.strokeWeight(this.sw+10);
        this.pg.stroke('rgba(0,0,0,0)');
      };

      s.keyPressed = () => {
        if (s.key === 'c') {
          console.log(this.pg);
          //s['redraw']();
          window.location.reload();
        }
      };
    };

    this.canvas = new p5(sketch);
  }

  next(num:number)
  {
    this.canvas ={};
    this.currentNumber = this.currentNumber+1
    if(this.currentNumber<10)
    {
      this.currentImage= this.imagearr[this.currentNumber]
    }else{
      var digits = this.currentNumber.toString().split('');
      var realDigits = digits.map(Number)
      this.currentImage= this.imagearr[realDigits[0]]
    }

    this.ii =num;
    let uu = localStorage.getItem('numberV');
    
    if(uu == null)
    {
      localStorage.setItem('numberV', JSON.stringify({key:0,image:this.imagearr[1]}));
      let uiu = JSON.parse(localStorage.getItem('numberV') ||  '{}');

      localStorage.setItem('numberV', JSON.stringify({key:uiu.key+1,image:this.imagearr[uiu.key+1]}));


    }else{
      let uiu = JSON.parse(localStorage.getItem('numberV') ||  '{}');
      localStorage.setItem('numberV', JSON.stringify({key:uiu.key+1,image:this.imagearr[uiu.key+1]}));
      
      console.log("sssss",localStorage.getItem('numberV'));
    }

    

    //localStorage.setItem('numberV', (parseInt(uu)+1).toString());
    window.location.reload();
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
    }
    //alert(this.currentNumber)
  }

  red()
  {
    //this.c[0] = s.color(150, 220, 555);
  }


  blue()
  {
    
  }


  green()
  {
    
  }


  yellow()
  {
    
  }


  




}
